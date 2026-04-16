# Backend Architecture: Online Shopping Application

## 1. Purpose and Scope
This document explains how the backend is structured, how data flows from API to database, and which components are responsible for each concern.

Codebase root covered by this document:
- `Backend/online-shopping`

## 2. Technology Stack
- Java + Spring Boot (`@SpringBootApplication`)
- Spring Web (REST controllers)
- Spring Data JPA (DAO interfaces)
- Hibernate ORM (entity mapping)
- MySQL (`online_shopping` schema)
- Jackson (JSON serialization)
- Multipart file upload for product images

Primary bootstrap class:
- `src/main/java/com/onlineshopping/OnlineShoppingApplication.java`

## 3. Architecture Style
The project follows a layered MVC-style backend with DAO pattern:

- Controller layer: request handling and response shaping
- Service layer: currently minimal and focused on product image+save flow
- DAO layer: repository interfaces for persistence operations
- Model layer: JPA entities
- DTO layer: request and response contracts
- Utility layer: constants, helper methods, file storage implementation

### 3.1 Practical Layer Usage in This Codebase
A service layer exists, but most controllers directly use DAOs. Only product creation delegates to `ProductService`.

This means business rules are distributed across controllers rather than centralized in services.

## 4. Package Structure and Responsibilities
`com.onlineshopping.controller`
- API endpoints for user, product, cart, order, category.

`com.onlineshopping.service`
- `ProductService` + `ProductServiceImpl`.
- Handles image storage + product save.

`com.onlineshopping.dao`
- Spring Data repository interfaces for CRUD and custom query methods.

`com.onlineshopping.model`
- JPA entities: `User`, `Address`, `Category`, `Product`, `Cart`, `Orders`.

`com.onlineshopping.dto`
- Request/response DTOs used by controllers for API payloads.

`com.onlineshopping.utility`
- Delivery enums and helper utilities.
- File storage contract and implementation.

## 5. Runtime Configuration
From `src/main/resources/application.properties`:

- MySQL URL: `jdbc:mysql://localhost:3306/online_shopping?createDatabaseIfNotExist=true&useUnicode=true`
- DB user: `root`
- DB password: `root`
- JPA DDL mode: `update`
- Hibernate dialect: `org.hibernate.dialect.MySQL57Dialect`
- Image disk base path: `D:/CDAC project/Images`
- Jackson: `spring.jackson.serialization.fail-on-empty-beans=false`

## 6. Request Flow (End-to-End)
Typical API flow:

1. HTTP request enters a controller endpoint (`@RestController`).
2. Controller parses DTO/body/query params.
3. Controller resolves entities (often directly via DAO).
4. For product creation, image file is stored first via `StorageService`.
5. Entity/entities are persisted using DAO (`JpaRepository`).
6. Controller builds response DTO/entity and returns `ResponseEntity`.

## 7. Controller and Endpoint Map
Base URL prefixes are from `@RequestMapping` at class level.

## 7.1 UserController
File: `src/main/java/com/onlineshopping/controller/UserController.java`

Base path: `api/user`
CORS: `http://localhost:3000`

Endpoints:
- `POST api/user/register`
  - Request DTO: `AddUserRequest`
  - Action: Creates `Address`, then creates `User` with that address.
  - Response: saved `User`

- `POST api/user/login`
  - Request DTO: `UserLoginRequest`
  - Action: lookup by email + password + role via `UserDao`
  - Response: matched `User` (or null if not found)

- `GET api/user/deliveryperson/all`
  - Action: fetch users with role `Delivery`
  - Response: `List<User>`

## 7.2 ProductController
File: `src/main/java/com/onlineshopping/controller/ProductController.java`

Base path: `api/product`
CORS: `http://localhost:3000`

Endpoints:
- `POST api/product/add`
  - Request model: `ProductAddRequest` (includes `MultipartFile image`)
  - Action: maps DTO to `Product`, resolves category, stores image, saves product.
  - Response: saved `Product`

- `GET api/product/all`
  - Action: fetch all products
  - Response: `List<Product>`

- `GET api/product/id?productId={id}`
  - Action: fetch product by id
  - Response: `Product`

- `GET api/product/category?categoryId={id}`
  - Action: fetch products by category id
  - Response: `List<Product>`

- `GET api/product/{productImageName}` (produces `image/*`)
  - Action: load image file from disk and stream to response
  - Response: binary image stream

## 7.3 CartController
File: `src/main/java/com/onlineshopping/controller/CartController.java`

Base path: `api/user/`
CORS: `http://localhost:3000`

Endpoints:
- `POST api/user/cart/add`
  - Request DTO: `AddToCartRequest`
  - Action: resolve user/product, create cart row
  - Response: HTTP 200

- `GET api/user/mycart?userId={id}`
  - Action: fetch cart rows, map to `CartDataResponse`, compute total
  - Response DTO: `CartResponse`

- `GET api/user/mycart/remove?cartId={id}`
  - Action: delete cart row by id
  - Response: `"SUCCESS"`

## 7.4 OrderController
File: `src/main/java/com/onlineshopping/controller/OrderController.java`

Base path: `api/user/`
CORS: `*` (all origins)

Endpoints:
- `POST api/user/order?userId={id}`
  - Action: creates one order group id, converts all user cart items to `Orders`, deletes cart rows
  - Response: `"ORDER SUCCESS"`

- `GET api/user/myorder?userId={id}`
  - Action: fetch order rows for user and map to `MyOrderResponse`
  - Response: `List<MyOrderResponse>`

- `GET api/user/admin/allorder`
  - Action: fetch all orders for admin view
  - Response: `List<MyOrderResponse>`

- `GET api/user/admin/showorder?orderId={orderId}`
  - Action: fetch all rows in an order group
  - Response: `List<MyOrderResponse>`

- `POST api/user/admin/order/deliveryStatus/update`
  - Request DTO: `UpdateDeliveryStatusRequest`
  - Action: update delivery status/date/time for all rows in an order group
  - Response: `List<MyOrderResponse>`

- `POST api/user/admin/order/assignDelivery`
  - Request DTO: `UpdateDeliveryStatusRequest`
  - Action: assign delivery person id to all rows in an order group
  - Response: `List<MyOrderResponse>`

- `GET api/user/delivery/myorder?deliveryPersonId={id}`
  - Action: fetch rows assigned to delivery person
  - Response: `List<MyOrderResponse>`

## 7.5 CategoryController
File: `src/main/java/com/onlineshopping/controller/CategoryController.java`

Base path: `api/category`
CORS: `http://localhost:3000`

Endpoints:
- `GET api/category/all`
  - Action: fetch all categories
  - Response: `List<Category>`

- `POST api/category/add`
  - Request: `Category`
  - Action: save category
  - Response: saved `Category` or failure message

## 8. Service Layer
### 8.1 ProductService
Files:
- `src/main/java/com/onlineshopping/service/ProductService.java`
- `src/main/java/com/onlineshopping/service/ProductServiceImpl.java`

Method:
- `addProduct(Product product, MultipartFile productImmage)`

Flow:
1. Store image via `StorageService.store(...)`
2. Set generated image name on product
3. Save product via `ProductDao`

## 9. Data Access Layer (DAOs)
Repository files:
- `AddressDao`
- `CartDao`
- `CategoryDao`
- `OrderDao`
- `ProductDao`
- `UserDao`

Notable derived query methods:
- `UserDao.findByEmailIdAndPasswordAndRole(...)`
- `UserDao.findByRole(...)`
- `ProductDao.findByCategoryId(...)`
- `CartDao.findByUser_id(...)`
- `OrderDao.findByUser_id(...)`
- `OrderDao.findByOrderId(...)`
- `OrderDao.findByUser_idAndProduct_id(...)`
- `OrderDao.findByDeliveryPersonId(...)`

## 10. Domain Model and Relationships
## 10.1 Entities
`Address`
- `id`, `street`, `city`, `pincode`

`User`
- `id`, `firstName`, `lastName`, `emailId`, `password`, `phoneNo`, `role`, `address`
- `password` has `@JsonIgnore`
- `address` mapped with `@OneToOne`

`Category`
- `id`, `title`, `description`

`Product`
- `id`, `title`, `description`, `quantity`, `price`, `imageName`, `category`
- `category` mapped `@ManyToOne`

`Cart`
- `id`, `product`, `user`, `quantity`
- `product` and `user` both mapped as `@OneToOne`

`Orders`
- `id`, `orderId`, `product`, `user`, `quantity`, `orderDate`, `deliveryStatus`, `deliveryDate`, `deliveryTime`, `deliveryAssigned`, `deliveryPersonId`
- `product` and `user` mapped as `@OneToOne`
- delivery person stored as primitive int id, not relation mapping

## 10.2 Relationship Notes
Current JPA mappings use `@OneToOne` for `Cart -> User/Product` and `Orders -> User/Product`.
In ecommerce behavior, these are usually many-to-one relationships.

## 11. DTO Contracts
Request DTOs:
- `AddUserRequest`
- `UserLoginRequest`
- `ProductAddRequest`
- `AddToCartRequest`
- `UpdateDeliveryStatusRequest`
- `AddReviewRequest` (present but currently not used in controllers)

Response DTOs:
- `CartDataResponse`
- `CartResponse`
- `MyOrderResponse`
- `OrderDataResponse` (defined but not effectively used in current response outputs)
- `UserResponse` (empty class)

## 12. Utilities and Cross-Cutting Components
`Constants`
- Delivery status/time/assignment enums with display values.

`Helper`
- Generates random 10-character uppercase alphanumeric order id.

`StorageService` + `StorageServiceImpl`
- Supports listing, storing, loading, and deleting image files.
- Uses configured disk path (`disk.upload.basepath`).
- Generates UUID-based image filenames.

## 13. CORS and Exposure
CORS is per-controller and inconsistent:
- Most controllers allow only `http://localhost:3000`
- `OrderController` allows all origins (`*`)

This can affect deployment behavior and security posture.

## 14. Known Gaps and Technical Debt
## 14.1 Build and Dependency Management
- `mvnw` and `.mvn/wrapper` exist, but project descriptor file (`pom.xml`) is missing.
- Without `pom.xml`, backend dependencies cannot be resolved or built.

## 14.2 Security
- Login compares plain-text password values.
- No Spring Security/JWT/session authorization for protected routes.
- Admin endpoints are exposed without role guard at backend middleware level.

## 14.3 Validation and Error Handling
- DTOs have no bean validation annotations (`@NotNull`, `@Email`, etc.).
- No centralized exception handling (`@ControllerAdvice`).
- Most endpoints always return 200-style responses even for missing entities.

## 14.4 Data Modeling
- Delivery person uses primitive id instead of JPA relation.
- Dates and times in `Orders` are string fields rather than temporal types.
- Repeated mapping logic for order response transformation appears in multiple methods.

## 14.5 Logging and Operational Quality
- Heavy use of `System.out.println` instead of structured logger (`Slf4j`).
- Minimal tests (`contextLoads` only).

## 15. Suggested Evolution Path
1. Restore/add `pom.xml` and lock dependency versions.
2. Add Spring Security with authentication + role-based authorization.
3. Introduce service layer for all domains (user/cart/order/category).
4. Add DTO validation and global exception handling.
5. Refactor entity relationships (`ManyToOne` where appropriate).
6. Replace string date fields with temporal types.
7. Extract response mappers for order/cart transformations.
8. Replace console logs with structured logging.
9. Add unit/integration tests for controller + service + repository flows.

## 16. High-Level Component Diagram (Text)
Client (React Frontend)
-> REST Controllers (`api/user`, `api/product`, `api/category`)
-> Service (`ProductService` only for now)
-> DAO (`JpaRepository` interfaces)
-> MySQL Database (`online_shopping`)

Image path:
Client upload
-> `ProductController` + `ProductService`
-> `StorageServiceImpl` writes file to disk (`disk.upload.basepath`)
-> `Product.imageName` persisted
-> `GET api/product/{productImageName}` streams file from disk
