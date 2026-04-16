import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, Link } from "react-router-dom";

const UserLoginForm = () => {
  const navigate = useNavigate();

  const [loginRequest, setLoginRequest] = useState({
    emailId: "",
    password: "",
    role: "",
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Registered users:", users);
  }, []);

  const handleUserInput = (e) => {
    setLoginRequest({ ...loginRequest, [e.target.name]: e.target.value });
  };

  const loginAction = (e) => {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    
    const allUsers = [...users, ...registeredUsers];
    const user = allUsers.find(
      u => u.emailId === loginRequest.emailId && u.password === loginRequest.password
    );

    if (user) {
      if (user.role === loginRequest.role) {
        sessionStorage.setItem("active-user", JSON.stringify(user));
        
        toast.success("Welcome back!", {
          position: "top-center",
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        setTimeout(() => {
          navigate("/home");
          window.location.reload(true);
        }, 1500);
      } else {
        toast.error("Invalid role selected!", {
          position: "top-center",
          autoClose: 2000,
        });
      }
    } else {
      toast.error("Invalid email or password!", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-primary py-6 text-center">
            <div className="flex justify-center mb-2">
              <span className="material-icons text-4xl text-white">login</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
            <p className="text-white/80 mt-1">Sign in to your account</p>
          </div>
          
          <div className="p-8">
            <form onSubmit={loginAction}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Login As
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-icons text-gray-400">person</span>
                  <select
                    onChange={handleUserInput}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white"
                    name="role"
                    required
                  >
                    <option value="">Select Role</option>
                    <option value="Admin">Admin</option>
                    <option value="Customer">Customer</option>
                    <option value="Delivery">Delivery Person</option>
                  </select>
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 material-icons text-gray-400">arrow_drop_down</span>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-icons text-gray-400">email</span>
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="emailId"
                    name="emailId"
                    onChange={handleUserInput}
                    value={loginRequest.emailId}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-icons text-gray-400">lock</span>
                  <input
                    type="password"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="password"
                    name="password"
                    onChange={handleUserInput}
                    value={loginRequest.password}
                    autoComplete="on"
                    required
                    placeholder="Enter your password"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-medium transition-all hover:bg-primary-light hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span className="material-icons">login</span>
                Sign In
              </button>
              
              <div className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  Don't have an account?{" "}
                  <Link to="/user/register" className="text-primary font-medium hover:underline">
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default UserLoginForm;