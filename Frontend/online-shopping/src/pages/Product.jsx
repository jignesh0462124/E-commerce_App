import GetAllCategories from "../productComponent/GetAllCategories";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Product = () => {
  const { productId } = useParams();

  let user = JSON.parse(sessionStorage.getItem("active-user"));

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const [product, setProduct] = useState({
    id: null,
    title: "",
    description: "",
    quantity: 0,
    price: 0,
    imageUrl: "",
    category: { id: null, title: "" },
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setCartItems(savedCart);
    setWishlistItems(savedWishlist);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const isOutOfStock = product.quantity === 0 || product.quantity < 1;
  const subtotal = product.price * quantity;
  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  useEffect(() => {
    const fetchProductAndRelated = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const data = await response.json();
        
        setProduct({
          id: data.id,
          title: data.title,
          description: data.description,
          quantity: 10,
          price: data.price,
          imageUrl: data.image,
          category: { id: 1, title: data.category }
        });

        const relatedResponse = await fetch(`https://fakestoreapi.com/products/category/${data.category}`);
        const relatedData = await relatedResponse.json();
        
        const transformedRelated = relatedData
          .filter(p => p.id !== parseInt(productId))
          .map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            price: item.price,
            quantity: 10,
            imageUrl: item.image,
            category: { id: 1, title: item.category }
          }));
        
        setProducts(transformedRelated);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductAndRelated();
    } else {
      setLoading(false);
    }
  }, [productId]);

  const handleQuantityChange = (change) => {
    setQuantity(prev => {
      const newQty = prev + change;
      if (newQty < 1) return 1;
      if (newQty > product.quantity) return product.quantity;
      return newQty;
    });
  };

  const handleAddToCart = () => {
    if (user == null) {
      toast.error("Please login to add items to cart!", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }

    const existingItem = cartItems.find(item => item.id === product.id);

    if (existingItem) {
      const updatedCart = cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + quantity, product.quantity) }
          : item
      );
      setCartItems(updatedCart);
    } else {
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.imageUrl,
        quantity: quantity,
        stock: product.quantity
      };
      setCartItems([...cartItems, newItem]);
    }

    toast.success(`Added ${quantity} item(s) to cart!`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  const handleWishlistToggle = () => {
    if (user == null) {
      toast.error("Please login to add to wishlist!", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }

    const exists = wishlistItems.some(item => item.id === product.id);

    if (exists) {
      setWishlistItems(wishlistItems.filter(item => item.id !== product.id));
      toast.info("Removed from wishlist!", {
        position: "top-center",
        autoClose: 2000,
      });
    } else {
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.imageUrl
      };
      setWishlistItems([...wishlistItems, newItem]);
      toast.success("Added to wishlist!", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/5">
              <GetAllCategories />
            </div>
            <div className="lg:w-4/5">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="animate-pulse">
                  <div className="h-96 bg-gray-200 rounded-xl mb-6"></div>
                  <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/5">
            <GetAllCategories />
          </div>

          <div className="lg:w-4/5">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 p-6 bg-gray-50">
                  <div className="relative bg-white rounded-xl p-4 shadow-sm">
                    <img
                      src={product.imageUrl || "https://via.placeholder.com/400x500?text=No+Image"}
                      alt={product.title}
                      className="w-full h-64 lg:h-96 object-contain"
                    />
                    {isOutOfStock && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Out of Stock
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:w-3/5 p-6 lg:p-8">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-3 capitalize">
                          {product.category?.title}
                        </span>
                        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 pr-4">
                          {product.title}
                        </h1>
                      </div>
                      <button
                        onClick={handleWishlistToggle}
                        className={`p-2 rounded-full transition-all hover:scale-110 ${
                          isInWishlist 
                            ? "text-red-500 bg-red-50" 
                            : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                        }`}
                      >
                        <span className="material-icons text-2xl">
                          {isInWishlist ? "favorite" : "favorite_border"}
                        </span>
                      </button>
                    </div>

                    <div className="text-gray-600 leading-relaxed">
                      <p className="line-clamp-3">{product.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <span className="text-3xl font-bold text-primary">
                          ₹{product.price.toFixed(2)}
                        </span>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        isOutOfStock 
                          ? "bg-red-100 text-red-600" 
                          : "bg-green-100 text-green-600"
                      }`}>
                        {isOutOfStock ? "Out of Stock" : "In Stock"}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={`flex items-center border border-gray-200 rounded-lg ${isOutOfStock ? 'opacity-50' : ''}`}>
                        <button
                          onClick={() => handleQuantityChange(-1)}
                          disabled={quantity <= 1 || isOutOfStock}
                          className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-l-lg"
                        >
                          <span className="material-icons">remove</span>
                        </button>
                        <span className="px-6 py-2 font-medium text-lg min-w-[60px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(1)}
                          disabled={quantity >= product.quantity || isOutOfStock}
                          className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-r-lg"
                        >
                          <span className="material-icons">add</span>
                        </button>
                      </div>

                      <button
                        onClick={handleAddToCart}
                        disabled={isOutOfStock}
                        className={`flex-1 lg:flex-none lg:px-8 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                          isOutOfStock
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : "bg-primary text-white hover:bg-primary-light hover:shadow-lg hover:scale-105"
                        }`}
                      >
                        <span className="material-icons">shopping_cart</span>
                        Add to Cart
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3 bg-gray-50 rounded-lg px-4">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="text-xl font-bold text-primary">
                        ₹{subtotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {products.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span className="material-icons text-primary">shopping_bag</span>
                  Related Products
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {products.slice(0, 4).map((prod) => (
                    <div key={prod.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      <div className="h-48 overflow-hidden bg-gray-50 p-4">
                        <img
                          src={prod.imageUrl}
                          alt={prod.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2">
                          {prod.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">
                            ₹{prod.price.toFixed(2)}
                          </span>
                          <Link
                            to={`/product/${prod.id}`}
                            className="text-sm text-primary hover:underline"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Product;