import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DeliveryPersonHeader = () => {
  const userLogout = () => {
    toast.success("Logged out!", {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
    sessionStorage.removeItem("active-delivery");
    setTimeout(() => {
      window.location.reload(true);
    }, 1000);
  };

  return (
    <div className="flex items-center space-x-4">
      <Link to="/user/delivery/myorders" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        My Deliveries
      </Link>
      <Link to="/user/admin/searchOrder" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
        Update Delivery
      </Link>
      <button onClick={userLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
        Logout
      </button>
      <ToastContainer />
    </div>
  );
};

export default DeliveryPersonHeader;