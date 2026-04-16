import { useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

const AddUserForm = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
    phoneNo: "",
    street: "",
    city: "",
    pincode: "",
    role: "Customer",
  });

  const handleUserInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveUser = (event) => {
    event.preventDefault();
    
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    
    const userExists = existingUsers.some(u => u.emailId === user.emailId);
    
    if (userExists) {
      toast.error("User with this email already exists!", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }
    
    const newUser = {
      ...user,
      id: Date.now(),
    };
    
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));
    
    toast.success("Registered Successfully!", {
      position: "top-center",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
    
    setTimeout(() => {
      navigate("/user/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-primary py-6 text-center">
            <div className="flex justify-center mb-2">
              <span className="material-icons text-4xl text-white">person_add</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Create Account</h2>
            <p className="text-white/80 mt-1">Join us today</p>
          </div>
          
          <div className="p-8">
            <form onSubmit={saveUser}>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="firstName"
                    name="firstName"
                    onChange={handleUserInput}
                    value={user.firstName}
                    required
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="lastName"
                    name="lastName"
                    onChange={handleUserInput}
                    value={user.lastName}
                    required
                    placeholder="Doe"
                  />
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
                    value={user.emailId}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="mb-5">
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
                    value={user.password}
                    required
                    placeholder="Create a password"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-icons text-gray-400">phone</span>
                  <input
                    type="tel"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="phoneNo"
                    name="phoneNo"
                    onChange={handleUserInput}
                    value={user.phoneNo}
                    required
                    placeholder="1234567890"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Street Address
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 material-icons text-gray-400">home</span>
                  <textarea
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="street"
                    name="street"
                    rows="2"
                    onChange={handleUserInput}
                    value={user.street}
                    placeholder="123 Main Street"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="city"
                    name="city"
                    onChange={handleUserInput}
                    value={user.city}
                    required
                    placeholder="New York"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Pincode
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    id="pincode"
                    name="pincode"
                    onChange={handleUserInput}
                    value={user.pincode}
                    required
                    placeholder="10001"
                  />
                </div>
              </div>

              <input
                type="hidden"
                name="role"
                value="Customer"
              />
              
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-medium transition-all hover:bg-primary-light hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span className="material-icons">how_to_reg</span>
                Create Account
              </button>
              
              <div className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  Already have an account?{" "}
                  <Link to="/user/login" className="text-primary font-medium hover:underline">
                    Sign in here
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

export default AddUserForm;