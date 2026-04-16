import { Link } from "react-router-dom";

const NormalHeader = () => {
  return (
    <div className="flex items-center space-x-4">
      <Link
        to="/user/register"
        className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Register
      </Link>
      <Link
        to="/user/login"
        className="bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all"
      >
        Login
      </Link>
    </div>
  );
};

export default NormalHeader;