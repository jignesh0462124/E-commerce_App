import { Link } from "react-router-dom";
import RoleNav from "./RoleNav";
import logo from "../images/kart.png";

const Header = () => {
  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img
              src={logo}
              width="40"
              height="40"
              className="rounded-lg"
              alt="logo"
            />
            <Link to="/" className="ml-3 text-white text-xl font-bold hover:text-accent transition-colors">
              Total Mart
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                to="/about"
                className="text-white hover:bg-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="text-white hover:bg-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <RoleNav />
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              className="bg-secondary inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-opacity-80 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;