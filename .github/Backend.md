# Backend Architecture: Online Shopping Application with Supabase

## 1. Purpose and Scope

This document explains how the backend is structured after replacing MySQL and local file storage with Supabase.

Codebase root covered by this document:

* `Backend/online-shopping`

---

# 2. Technology Stack

* Java + Spring Boot
* Spring Web
* Spring Data JPA
* Hibernate ORM
* Supabase PostgreSQL Database
* Supabase Storage Bucket for product images
* Jackson for JSON serialization
* Multipart file upload
* Lombok
* Maven

Primary bootstrap class:

* `src/main/java/com/onlineshopping/OnlineShoppingApplication.java`

---

# 3. Updated Architecture Style

The project follows a layered backend architecture:

* Controller Layer
* Service Layer
* Repository Layer
* DTO Layer
* Entity Layer
* Utility Layer
* Supabase Integration Layer

New external integrations:

1. Supabase PostgreSQL replaces MySQL.
2. Supabase Storage replaces local disk image storage.
3. Optional Supabase Auth can later replace custom login.

---

# 4. Updated Package Structure

`com.onlineshopping.controller`

* REST APIs for user, category, product, cart, and order.

`com.onlineshopping.service`

* Business logic.
* Product image upload to Supabase Storage.
* Cart and order processing.

`com.onlineshopping.repository`

* JPA repositories for PostgreSQL.

`com.onlineshopping.model`

* Entity classes.

`com.onlineshopping.dto`

* Request and response DTOs.

`com.onlineshopping.config`

* Supabase configuration.
* CORS configuration.
* Security configuration.

`com.onlineshopping.utility`

* Helper methods.
* Constants.
* Supabase storage utility.

---

# 5. Maven Dependencies

Add these dependencies inside `pom.xml`:

```xml
<dependencies>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>

    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>

    <dependency>
        <groupId>com.squareup.okhttp3</groupId>
        <artifactId>okhttp</artifactId>
        <version>4.12.0</version>
    </dependency>

    <dependency>
        <groupId>com.fasterxml.jackson.core</groupId>
        <artifactId>jackson-databind</artifactId>
    </dependency>

</dependencies>
```

---

# 6. Supabase Project Setup

Create a project in Supabase.

Required Supabase modules:

* PostgreSQL Database
* Storage Bucket
* API Keys

Create a bucket:

* Bucket Name: `product-images`
* Public Bucket: `true`

---

# 7. Application Properties

Replace the old MySQL configuration with PostgreSQL Supabase configuration.

```properties
spring.datasource.url=jdbc:postgresql://YOUR_SUPABASE_HOST:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=YOUR_SUPABASE_DB_PASSWORD
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

supabase.url=https://YOUR_PROJECT.supabase.co
supabase.api.key=YOUR_SUPABASE_ANON_OR_SERVICE_ROLE_KEY
supabase.storage.bucket=product-images
```

---

# 8. Supabase Storage Integration

Instead of storing product images locally:

Old Flow:

```text
Upload Image -> Local Folder -> Save File Name in Database
```

New Flow:

```text
Upload Image -> Supabase Storage Bucket -> Save Public URL in Database
```

---

# 9. Product Entity Changes

Old field:

```java
private String imageName;
```

Replace with:

```java
private String imageUrl;
```

Example:

```java
@Entity
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private String description;
    private Integer quantity;
    private Double price;

    private String imageUrl;

    @ManyToOne
    private Category category;
}
```

---

# 10. Supabase Storage Service

Create:

* `StorageService.java`
* `SupabaseStorageServiceImpl.java`

Example interface:

```java
public interface StorageService {
    String uploadFile(MultipartFile file);
}
```

Example implementation logic:

```java
@Service
public class SupabaseStorageServiceImpl implements StorageService {

    @Value("${supabase.url}")
    private String supabaseUrl;

    @Value("${supabase.api.key}")
    private String supabaseApiKey;

    @Value("${supabase.storage.bucket}")
    private String bucketName;

    @Override
    public String uploadFile(MultipartFile file) {
        // Generate unique file name
        // Upload file using OkHttp client
        // Return public URL of uploaded image
        return uploadedImageUrl;
    }
}
```

---

# 11. Product Add Flow with Supabase

Updated flow:

1. User uploads product image.
2. Backend receives multipart file.
3. `StorageService.uploadFile()` uploads image to Supabase Storage.
4. Supabase returns public image URL.
5. Backend stores image URL in PostgreSQL.
6. Product API returns product with image URL.

Example response:

```json
{
  "id": 1,
  "title": "Laptop",
  "description": "Gaming Laptop",
  "price": 55000,
  "quantity": 5,
  "imageUrl": "https://your-project.supabase.co/storage/v1/object/public/product-images/laptop.png"
}
```

---

# 12. Updated Database Layer

Replace MySQL with PostgreSQL.

Old:

* MySQL Dialect
* MySQL Driver
* `online_shopping` schema

New:

* PostgreSQL Dialect
* PostgreSQL Driver
* Supabase Hosted PostgreSQL

Repository interfaces remain the same because Spring Data JPA works similarly with PostgreSQL.

Example:

```java
@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {
    List<Product> findByCategoryId(Integer categoryId);
}
```

---

# 13. Recommended Entity Relationship Improvements

Improve the current entity mappings:

```java
@ManyToOne
private User user;

@ManyToOne
private Product product;
```

Use `ManyToOne` instead of `OneToOne` in:

* Cart
* Orders

Because:

* One user can have multiple cart items.
* One product can appear in many cart items.
* One product can appear in many orders.

---

# 14. Security Improvements

Current backend uses plain-text passwords.

Recommended improvements:

* Use BCrypt password hashing.
* Use Spring Security.
* Use JWT Authentication.
* Protect admin routes.
* Protect delivery routes.

Example password encoding:

```java
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}
```

---

# 15. Suggested Supabase Tables

Main tables:

* users
* addresses
* categories
* products
* cart
* orders

Additional recommended tables:

* reviews
* wishlist
* notifications
* payment_transactions

---

# 16. Suggested Folder Structure

```text
src/main/java/com/onlineshopping
│
├── controller
├── service
├── service/impl
├── repository
├── model
├── dto
├── config
├── utility
├── exception
├── security
└── OnlineShoppingApplication.java
```

---

# 17. Updated High-Level Component Flow

```text
React Frontend
    ↓
Spring Boot REST APIs
    ↓
Service Layer
    ↓
Supabase Storage Bucket (for product images)
    ↓
Supabase PostgreSQL Database
```

---

# 18. Migration Checklist

1. Remove MySQL dependency.
2. Add PostgreSQL dependency.
3. Update `application.properties`.
4. Create Supabase project.
5. Create storage bucket.
6. Replace `imageName` with `imageUrl`.
7. Replace local disk storage logic.
8. Add Supabase upload service.
9. Test product upload API.
10. Test image URL rendering in frontend.
11. Add Spring Security and JWT.
12. Deploy backend.

---

# 19. Benefits of Using Supabase

* No need to manage MySQL server manually.
* Cloud-hosted PostgreSQL.
* Built-in file storage.
* Public image URLs.
* Easier deployment.
* Good for React, Next.js, and mobile applications.
* Easier future integration with authentication and real-time notifications.

---

Original backend architecture referenced from your uploaded document. fileciteturn0file0
