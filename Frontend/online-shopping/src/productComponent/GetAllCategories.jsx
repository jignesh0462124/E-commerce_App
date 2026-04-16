import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const GetAllCategories = () => {
  const [categories, setCategories] = useState([]);

  const categoriesList = [
    { id: 1, title: "men's clothing" },
    { id: 2, title: "women's clothing" },
    { id: 3, title: "jewelery" },
    { id: 4, title: "electronics" }
  ];

  useEffect(() => {
    setCategories(categoriesList);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="bg-primary text-white px-4 py-3">
        <h3 className="font-semibold text-lg">Categories</h3>
      </div>
      <div className="divide-y divide-gray-100">
        <Link
          to="/home"
          className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
        >
          All Categories
        </Link>

        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/home/product/category/${category.id}/${category.title}`}
            className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors capitalize"
          >
            {category.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GetAllCategories;