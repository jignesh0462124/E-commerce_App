import Carousel from "./Carousel";
import GetAllCategories from "../productComponent/GetAllCategories";
import ProductCard from "../productComponent/ProductCard";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const HomePage = () => {
  const [products, setProducts] = useState([]);

  const { categoryId } = useParams();

  useEffect(() => {
    const fetchDummyProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        
        const transformedProducts = data.map(item => ({
          id: item.id,
          title: item.title,
          description: item.description,
          price: item.price,
          quantity: 10,
          imageUrl: item.image,
          category: { id: 1, title: item.category }
        }));
        
        setProducts(transformedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchDummyProducts();
  }, [categoryId]);

  const filterByCategory = (category) => {
    if (category === 'all') {
      fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
          const transformedProducts = data.map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            price: item.price,
            quantity: 10,
            imageUrl: item.image,
            category: { id: 1, title: item.category }
          }));
          setProducts(transformedProducts);
        });
    } else {
      fetch(`https://fakestoreapi.com/products/category/${category}`)
        .then(res => res.json())
        .then(data => {
          const transformedProducts = data.map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            price: item.price,
            quantity: 10,
            imageUrl: item.image,
            category: { id: 1, title: item.category }
          }));
          setProducts(transformedProducts);
        });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Carousel />
      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/5">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-primary text-white px-4 py-3">
                <h3 className="font-semibold text-lg">Categories</h3>
              </div>
              <div className="divide-y divide-gray-100">
                <button onClick={() => filterByCategory('all')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors font-medium">
                  All Categories
                </button>
                <button onClick={() => filterByCategory("men's clothing")} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors">
                  Men's Clothing
                </button>
                <button onClick={() => filterByCategory("women's clothing")} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors">
                  Women's Clothing
                </button>
                <button onClick={() => filterByCategory('jewelery')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors">
                  Jewelry
                </button>
                <button onClick={() => filterByCategory('electronics')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors">
                  Electronics
                </button>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-4/5">
            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No products available</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} item={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;