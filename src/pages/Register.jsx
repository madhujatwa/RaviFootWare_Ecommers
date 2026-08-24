import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Store,
  Truck,
  Eye,
  EyeOff,
} from "lucide-react";

import { registerWholesaler } from "../api/wholesalerApi";

const Register = () => {
  const navigate = useNavigate();

  // ==========================================
  // ROLE
  // ==========================================

  const [role, setRole] = useState("CUSTOMER");

  // ==========================================
  // PASSWORD VISIBILITY
  // ==========================================

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // ==========================================
  // LOADING
  // ==========================================

  const [loading, setLoading] = useState(false);

  // ==========================================
  // FORM DATA
  // ==========================================

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    city: "",
    state: "",
    shopName: "",
  });

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE ROLE
  // ==========================================

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    // Mobile validation
    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    try {
      setLoading(true);

      // ==========================================
      // REQUEST BODY
      // ==========================================

      const requestData = {
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        city: formData.city,
        state: formData.state,
        shopName: formData.shopName,
        role: role,
      };

      console.log(
        "Registration Request:",
        requestData
      );

      const response =
        await registerWholesaler(requestData);

      console.log(
        "Registration successful:",
        response
      );

      alert(
        "Account created successfully! Please login."
      );

      // Login page par redirect
      navigate("/login");

    } catch (error) {
      console.error(
        "Registration Error:",
        error
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data ||
        error?.message ||
        "Registration failed.";

      alert(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      {/* ================= HEADER ================= */}

      <div className="border-b border-gray-200 bg-white">

        <div className="mx-auto flex h-[70px] max-w-[1200px] items-center px-4 sm:px-6">

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171717]">
              <span className="text-xl">
                👟
              </span>
            </div>

            <div className="leading-none">

              <h1 className="text-[22px] font-extrabold tracking-wide text-[#171717]">
                FOOT
              </h1>

              <p className="mt-1 text-[13px] font-bold tracking-[2px] text-[#e85d04]">
                WARE
              </p>

            </div>

          </Link>

        </div>

      </div>


      {/* ================= MAIN ================= */}

      <main className="flex justify-center px-4 py-10">

        <div className="w-full max-w-[500px] rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">


          {/* ================= TITLE ================= */}

          <div className="mb-7 text-center">

            <h1 className="text-2xl font-extrabold text-gray-900">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Join FootWare and start shopping
            </p>

          </div>


          {/* ================= ROLE ================= */}

          <div className="mb-6">

            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Select Account Type
            </label>

            <div className="grid grid-cols-3 gap-2">


              {/* CUSTOMER */}

              <button
                type="button"
                onClick={() =>
                  handleRoleChange("CUSTOMER")
                }
                className={`rounded-lg border p-3 transition ${
                  role === "CUSTOMER"
                    ? "border-[#e85d04] bg-orange-50 text-[#e85d04]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >

                <UserRound
                  size={22}
                  className="mx-auto mb-2"
                />

                <span className="text-xs font-semibold">
                  Customer
                </span>

              </button>


              {/* WHOLESALER */}

              <button
                type="button"
                onClick={() =>
                  handleRoleChange("WHOLESALER")
                }
                className={`rounded-lg border p-3 transition ${
                  role === "WHOLESALER"
                    ? "border-[#e85d04] bg-orange-50 text-[#e85d04]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >

                <Store
                  size={22}
                  className="mx-auto mb-2"
                />

                <span className="text-xs font-semibold">
                  Wholesaler
                </span>

              </button>


              {/* DISTRIBUTOR */}

              <button
                type="button"
                onClick={() =>
                  handleRoleChange("DISTRIBUTOR")
                }
                className={`rounded-lg border p-3 transition ${
                  role === "DISTRIBUTOR"
                    ? "border-[#e85d04] bg-orange-50 text-[#e85d04]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >

                <Truck
                  size={22}
                  className="mx-auto mb-2"
                />

                <span className="text-xs font-semibold">
                  Distributor
                </span>

              </button>

            </div>


            <p className="mt-2 text-xs text-gray-500">

              Selected:{" "}

              <span className="font-semibold text-[#e85d04]">
                {role}
              </span>

            </p>

          </div>


          {/* ================= FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >


            {/* FULL NAME */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />

            </div>


            {/* EMAIL */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />

            </div>


            {/* MOBILE */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Mobile Number
              </label>

              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter 10 digit mobile number"
                maxLength={10}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />

            </div>


            {/* CITY */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#e85d04]"
              />

            </div>


            {/* STATE */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#e85d04]"
              />

            </div>


            {/* SHOP NAME */}

            {(role === "WHOLESALER" ||
              role === "DISTRIBUTOR") && (

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Shop / Business Name
                </label>

                <input
                  type="text"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  placeholder="Enter shop or business name"
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#e85d04]"
                />

              </div>

            )}


            {/* PASSWORD */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 pr-10 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >

                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}

                </button>

              </div>

            </div>


            {/* CONFIRM PASSWORD */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2.5 pr-10 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >

                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}

                </button>

              </div>

            </div>


            {/* ================= SUBMIT ================= */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#171717] py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading
                ? "Creating Account..."
                : "Create Account"}

            </button>

          </form>


          {/* ================= LOGIN ================= */}

          <div className="mt-6 text-center text-sm text-gray-500">

            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-[#e85d04] hover:underline"
            >
              Login
            </Link>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Register;