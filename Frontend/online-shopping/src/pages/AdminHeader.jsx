import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminHeader = () => {
  let navigate = useNavigate();

  const adminLogout = () => {
    toast.success("Logged out!", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
    sessionStorage.removeItem("active-admin");
    setTimeout(() => {
      window.location.reload(true);
    }, 1000);
  };

  return (
    <div className="flex items-center space-x-4">
      <Link to="/addcategory" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        Add Category
      </Link>
      <Link to="/addproduct" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        Add Product
      </Link>
      <Link to="/user/admin/allorder" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        All Orders
      </Link>
      <Link to="/user/admin/assigndelivery" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        Assign Delivery
      </Link>
      <button onClick={adminLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
        Logout
      </button>
      <ToastContainer />
    </div>
  );
};

export default AdminHeader;