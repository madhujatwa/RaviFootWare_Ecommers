import { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";

import axios from "axios";
const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    console.log("Login form:", formData);

    const response = await axios.post(
      "http://localhost:8080/api/users/login",
      {
        email: formData.email,
        password: formData.password,
      }
    );

    console.log("Login Response:", response.data);

    // ==============================
    // GET JWT TOKEN
    // ==============================

    const token =
      response.data.token ||
      response.data.accessToken ||
      response.data.jwt;

    if (!token) {
      alert("Login successful, but token was not received.");
      return;
    }

    // Save token
    localStorage.setItem("token", token);

    // ==============================
    // GET ROLE FROM JWT
    // ==============================

    const payload = JSON.parse(
      atob(
        token
          .split(".")[1]
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );

    console.log("JWT Payload:", payload);

    const role =
      payload.role ||
      payload.roles?.[0] ||
      payload.authorities?.[0];

    console.log("Logged in Role:", role);

    // Save role
    localStorage.setItem("role", role);

    // ==============================
    // ROLE BASED REDIRECT
    // ==============================

    if (role === "WHOLESALER") {
      navigate("/wholesaler");
      return;
    }

    if (role === "DISTRIBUTOR") {
      navigate("/distributor");
      return;
    }

    if (role === "CUSTOMER" || role === "USER") {
      navigate("/");
      return;
    }

    // Unknown role
    alert("Unknown user role.");

  } catch (error) {

    console.error(
      "Login Error:",
      error
    );

    console.error(
      "Login Error Response:",
      error.response?.data
    );

    alert(
      error.response?.data?.message ||
      "Invalid email or password"
    );
  }
};
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4">

      <div className="w-full max-w-md">

        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171717]">
            <span className="text-xl">👟</span>
          </div>

          <div className="leading-none">
            <h1 className="text-2xl font-extrabold tracking-wide text-[#171717]">
              FOOT
            </h1>

            <p className="mt-1 text-xs font-bold tracking-[2px] text-[#e85d04]">
              WARE
            </p>
          </div>
        </Link>


        {/* Login Card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7 text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Login to your FootWare account
            </p>
          </div>


          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />
            </div>


            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-3 pr-11 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>


            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#e85d04] hover:text-[#c94f00]"
              >
                Forgot Password?
              </Link>
            </div>


            {/* Login Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#171717] py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
            >
              <LogIn size={18} />
              Login
            </button>

          </form>


          {/* Register */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">

            <p className="text-sm text-gray-500">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="mt-1 inline-block text-sm font-semibold text-[#e85d04] hover:text-[#c94f00]"
            >
              Create Account
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;