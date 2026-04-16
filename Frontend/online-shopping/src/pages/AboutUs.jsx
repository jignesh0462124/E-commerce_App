import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-primary py-8 text-center">
              <span className="material-icons text-5xl text-white">store</span>
              <h1 className="text-3xl font-bold text-white mt-4">About Total Mart</h1>
              <p className="text-white/80 mt-2">Your One-Stop Shopping Destination</p>
            </div>
            
            <div className="p-8">
              <div className="prose max-w-none text-gray-600">
                <p className="text-lg leading-relaxed mb-6">
                  Welcome to <strong className="text-primary">Total Mart</strong>, your ultimate online shopping destination. We make it easy to buy goods and services directly over the Internet from the comfort of your home.
                </p>

                <h2 className="text-xl font-bold text-gray-800 mb-3 mt-6 flex items-center gap-2">
                  <span className="material-icons text-primary">shopping_bag</span>
                  What We Do
                </h2>
                <p className="text-gray-600 mb-4">
                  Total Mart is an e-commerce platform that brings the marketplace to your fingertips. Browse thousands of products, compare prices, and make secure purchases - all with just a few clicks.
                </p>

                <h2 className="text-xl font-bold text-gray-800 mb-3 mt-6 flex items-center gap-2">
                  <span className="material-icons text-primary">stars</span>
                  Why Choose Us
                </h2>
                <ul className="list-none space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <span className="material-icons text-success mt-1">check_circle</span>
                    <span className="text-gray-600"><strong>Wide Product Range</strong> - From electronics to fashion, we have it all</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-icons text-success mt-1">check_circle</span>
                    <span className="text-gray-600"><strong>Secure Payments</strong> - Safe and encrypted transactions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-icons text-success mt-1">check_circle</span>
                    <span className="text-gray-600"><strong>Fast Delivery</strong> - Get your orders delivered quickly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-icons text-success mt-1">check_circle</span>
                    <span className="text-gray-600"><strong>24/7 Support</strong> - We're always here to help</span>
                  </li>
                </ul>

                <h2 className="text-xl font-bold text-gray-800 mb-3 mt-6 flex items-center gap-2">
                  <span className="material-icons text-primary">trending_up</span>
                  Our Mission
                </h2>
                <p className="text-gray-600 mb-6">
                  To provide a seamless online shopping experience with quality products, competitive prices, and exceptional customer service. We aim to make e-commerce accessible and enjoyable for everyone.
                </p>

                <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white text-center mt-8">
                  <h3 className="text-xl font-bold mb-2">Ready to Shop?</h3>
                  <p className="mb-4">Explore our wide range of products today!</p>
                  <Link to="/home" className="inline-flex items-center gap-2 bg-white text-primary px-6 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all">
                    <span className="material-icons">shopping_cart</span>
                    Start Shopping
                  </Link>
                </div>

                <div className="mt-10 pt-8 border-t border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="material-icons text-primary">person</span>
                    Creator
                  </h2>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary p-4 rounded-full">
                        <span className="material-icons text-3xl text-white">person</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">Ananya Singh</h3>
                        <p className="text-gray-600 flex items-center gap-2 mt-1">
                          <span className="material-icons text-sm">phone</span>
                          +91 87670 96082
                        </p>
                        <p className="text-gray-600 flex items-center gap-2 mt-1">
                          <span className="material-icons text-sm">email</span>
                          ananyaofficial85@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;