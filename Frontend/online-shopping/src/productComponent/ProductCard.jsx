import { Link } from "react-router-dom";
import CategoryNavigator from "./CategoryNavigator";

const ProductCard = (product) => {
  return (
    <div className="card bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.item.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          alt={product.item.title}
        />
        {product.item.category && (
          <span className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
            {product.item.category.title}
          </span>
        )}
      </div>

      <div className="p-4 flex-grow">
        <h5 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-1">
          {product.item.title}
        </h5>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.item.description}
        </p>
      </div>
      
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-primary">
            &#8377;{product.item.price}
          </span>
          <span className={`text-sm ${product.item.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.item.quantity > 0 ? `Stock: ${product.item.quantity}` : 'Out of Stock'}
          </span>
        </div>
        
        <Link
          to={`/product/${product.item.id}`}
          className="block w-full bg-primary text-white text-center py-2 rounded-lg font-medium transition-all hover:bg-primary-light hover:shadow-lg"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;