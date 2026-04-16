import { useState, useEffect } from "react";
import carousel1 from "../images/Banner1.jpg";
import carousel2 from "../images/2image.jpg";
import carousel3 from "../images/3image.jpg";
import carousel4 from "../images/4image.jpg";
import carousel5 from "../images/5image.jpg";

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [carousel1, carousel2, carousel3, carousel4, carousel5];
  const messages = [
    { title: "Welcome to Total Mart", subtitle: "Your One-Stop Shopping Destination" },
    { title: "Fresh Products", subtitle: "Quality Groceries at Best Prices" },
    { title: "Electronics", subtitle: "Latest Gadgets & Accessories" },
    { title: "Fashion", subtitle: "Trendy Styles for Everyone" },
    { title: "Fast Delivery", subtitle: "Delivery to Your Doorstep" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-64 md:h-96 overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img 
            src={slide} 
            className="w-full h-full object-cover" 
            alt={`Slide ${index + 1}`} 
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center px-4">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {messages[index].title}
              </h2>
              <p className="text-lg md:text-xl text-white/90 drop-shadow-md">
                {messages[index].subtitle}
              </p>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
      >
        <span className="material-icons text-white">chevron_left</span>
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
      >
        <span className="material-icons text-white">chevron_right</span>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? "bg-white w-8" 
                : "bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;