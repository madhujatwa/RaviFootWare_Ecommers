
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
import { registerDistributor } from "../api/adminApi";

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

    // Common location
    city: "",
    state: "",

    // Business fields
    shopName: "",
    gstin: "",

    // Wholesaler shop location
    shopAddress: "",
    cityArea: "",
    latitude: null,
longitude: null,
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

const captureShopLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  setLoading(true);

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      setFormData((prev) => ({
        ...prev,
        latitude,
        longitude,
      }));

      setLoading(false);

      alert("Shop location captured successfully!");
    },
    (error) => {
      setLoading(false);

      let message = "Unable to get your location.";

      if (error.code === error.PERMISSION_DENIED) {
        message = "Location permission denied. Please allow location access.";
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        message = "Location information is unavailable.";
      } else if (error.code === error.TIMEOUT) {
        message = "Location request timed out. Please try again.";
      }

      alert(message);
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    }
  );
};


  // ==========================================
  // HANDLE ROLE
  // ==========================================
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);

    if (selectedRole === "CUSTOMER") {
      setFormData((prev) => ({
        ...prev,
        shopName: "",
        gstin: "",
        shopAddress: "",
        cityArea: "",
      }));
    }
  };

  // ==========================================
  // RESET FORM
  // ==========================================
  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      city: "",
      state: "",
      shopName: "",
      gstin: "",
      shopAddress: "",
      cityArea: "",
       latitude: null,
    longitude: null,
    });
  };

  // ==========================================
  // SUBMIT
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ------------------------------------------
    // BASIC VALIDATION
    // ------------------------------------------

    if (!formData.fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // ------------------------------------------
    // MOBILE VALIDATION
    // ------------------------------------------

    if (!/^[0-9]{10}$/.test(formData.mobile.trim())) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    // ------------------------------------------
    // PASSWORD VALIDATION
    // ------------------------------------------

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    // ------------------------------------------
    // LOCATION VALIDATION
    // ------------------------------------------

    if (!formData.city.trim()) {
      alert("Please enter city.");
      return;
    }

    if (!formData.state.trim()) {
      alert("Please enter state.");
      return;
    }

    // ------------------------------------------
    // BUSINESS VALIDATION
    // ------------------------------------------

    if (role === "WHOLESALER" || role === "DISTRIBUTOR") {
      if (!formData.shopName.trim()) {
        alert("Please enter business/shop name.");
        return;
      }

      const gstin = formData.gstin.trim().toUpperCase();

      if (!gstin) {
        alert("Please enter GSTIN.");
        return;
      }

      if (gstin.length !== 15) {
        alert("GSTIN must be 15 characters.");
        return;
      }
    }

    // ------------------------------------------
    // WHOLESALER LOCATION VALIDATION
    // ------------------------------------------

    if (role === "WHOLESALER") {
      if (!formData.shopAddress.trim()) {
        alert("Please enter complete shop address.");
        return;
      }

      if (!formData.cityArea.trim()) {
        alert("Please enter shop area/locality.");
        return;
      }
    }

    try {
      setLoading(true);

      // ==========================================
      // CUSTOMER
      // ==========================================

      if (role === "CUSTOMER") {
        const customerData = {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          password: formData.password,
          city: formData.city.trim(),
          state: formData.state.trim(),
          role: "CUSTOMER",
        };

        console.log("CUSTOMER REGISTRATION DATA");
        console.log(customerData);

        alert(
          "Customer registration API is not connected yet."
        );

        return;
      }
      if (
  formData.latitude == null ||
  formData.longitude == null
) {
  alert("Please capture your shop location before registration.");
  return;
}

      // ==========================================
      // WHOLESALER
      // ==========================================

      if (role === "WHOLESALER") {
        const wholesalerData = {
          // User fields
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          password: formData.password,

          // Location
          city: formData.city.trim(),
          state: formData.state.trim(),

          // Business
          shopName: formData.shopName.trim(),
          businessName: formData.shopName.trim(),

          // Wholesaler shop location
        
// Wholesaler shop location
shopAddress: formData.shopAddress.trim(),
cityArea: formData.cityArea.trim(),

// GPS Coordinates
latitude: formData.latitude,
longitude: formData.longitude,

// GST
gstin: formData.gstin.trim().toUpperCase(),


          // Role
          role: "WHOLESALER",
        };

        console.log(
          "================================="
        );
        console.log("WHOLESALER REGISTRATION REQUEST");
        console.log(
          "================================="
        );
        console.log(wholesalerData);

        const response =
          await registerWholesaler(wholesalerData);

        console.log(
          "WHOLESALER REGISTRATION RESPONSE:",
          response
        );

        alert(
          "Wholesaler account created successfully! Please login."
        );

        resetForm();

        navigate("/login", {
          replace: true,
        });

        return;
      }

      // ==========================================
      // DISTRIBUTOR
      // ==========================================

      if (role === "DISTRIBUTOR") {
        const distributorData = {
          // User fields
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          password: formData.password,

          // Location
          city: formData.city.trim(),
          state: formData.state.trim(),

          // Business
          shopName: formData.shopName.trim(),
          businessName: formData.shopName.trim(),

          // Distributor fields
          gstin: formData.gstin.trim().toUpperCase(),
          stateCovered: formData.state.trim(),

          // Role
          role: "DISTRIBUTOR",
        };

        console.log(
          "================================="
        );
        console.log("DISTRIBUTOR REGISTRATION REQUEST");
        console.log(
          "================================="
        );
        console.log(distributorData);

        const response =
          await registerDistributor(distributorData);

        console.log(
          "DISTRIBUTOR REGISTRATION RESPONSE:",
          response
        );

        alert(
          "Distributor account created successfully! Please login."
        );

        resetForm();

        navigate("/login", {
          replace: true,
        });

        return;
      }

      alert(`Invalid role: ${role}`);

    } catch (error) {
      console.error(
        "================================="
      );
      console.error("REGISTRATION ERROR");
      console.error(
        "================================="
      );

      console.error(
        "STATUS:",
        error?.response?.status
      );

      console.error(
        "DATA:",
        error?.response?.data
      );

      console.error(
        "MESSAGE:",
        error?.message
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data ||
        error?.message ||
        "Registration failed.";

      alert(
        typeof message === "string"
          ? message
          : "Registration failed."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-[#fafafa] px-4 py-10">

      <div className="mx-auto w-full max-w-lg">

        {/* LOGO */}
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

        {/* CARD */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7 text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Register with FootWare
            </p>
          </div>

          {/* ROLE SELECTOR */}
          <div className="mb-7 grid grid-cols-3 gap-3">

            {/* CUSTOMER */}
            <button
              type="button"
              onClick={() => handleRoleChange("CUSTOMER")}
              className={`rounded-lg border p-4 transition ${
                role === "CUSTOMER"
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-gray-200 text-gray-600 hover:border-[#e85d04]"
              }`}
            >
              <UserRound
                className="mx-auto mb-2"
                size={22}
              />

              <span className="text-xs font-semibold">
                Customer
              </span>
            </button>

            {/* WHOLESALER */}
            <button
              type="button"
              onClick={() => handleRoleChange("WHOLESALER")}
              className={`rounded-lg border p-4 transition ${
                role === "WHOLESALER"
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-gray-200 text-gray-600 hover:border-[#e85d04]"
              }`}
            >
              <Store
                className="mx-auto mb-2"
                size={22}
              />

              <span className="text-xs font-semibold">
                Wholesaler
              </span>
            </button>

            {/* DISTRIBUTOR */}
            <button
              type="button"
              onClick={() => handleRoleChange("DISTRIBUTOR")}
              className={`rounded-lg border p-4 transition ${
                role === "DISTRIBUTOR"
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-gray-200 text-gray-600 hover:border-[#e85d04]"
              }`}
            >
              <Truck
                className="mx-auto mb-2"
                size={22}
              />

              <span className="text-xs font-semibold">
                Distributor
              </span>
            </button>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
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
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />
            </div>

            {/* EMAIL */}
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
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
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
                placeholder="10 digit mobile number"
                maxLength={10}
                required
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />
            </div>

            {/* PASSWORD */}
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
                  placeholder="Enter password"
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-3 pr-11 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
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
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-3 pr-11 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* BUSINESS FIELDS */}
            {role !== "CUSTOMER" && (
              <>
                {/* SHOP NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Business / Shop Name
                  </label>

                  <input
                    type="text"
                    name="shopName"
                    value={formData.shopName}
                    onChange={handleChange}
                    placeholder="Enter business name"
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                  />
                </div>

                {/* GSTIN */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    GSTIN
                  </label>

                  <input
                    type="text"
                    name="gstin"
                    value={formData.gstin}
                    onChange={handleChange}
                    placeholder="Enter 15 digit GSTIN"
                    maxLength={15}
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm uppercase outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                  />
                </div>
              </>
            )}

            {/* WHOLESALER SHOP LOCATION */}
            {role === "WHOLESALER" && (
              <>
                <div className="border-t border-gray-200 pt-5">
                  <h3 className="mb-1 text-base font-bold text-gray-900">
                    Shop Location Details
                  </h3>

                  <p className="mb-4 text-xs text-gray-500">
                    These details will help customers locate your shop on the map.
                  </p>

                  {/* SHOP ADDRESS */}
                  <div className="mb-5">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Complete Shop Address
                    </label>

                    <textarea
                      name="shopAddress"
                      value={formData.shopAddress}
                      onChange={handleChange}
                      placeholder="Enter shop number, building, street and landmark"
                      rows={3}
                      required
                      className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />
                  </div>

                  {/* AREA / LOCALITY */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Area / Locality
                    </label>

                    <input
                      type="text"
                      name="cityArea"
                      value={formData.cityArea}
                      onChange={handleChange}
                      placeholder="Example: Vijay Nagar, Palasia"
                      required
                      className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                    />
                  </div>
                </div>
              </>
            )}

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
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />
            </div>

            {/* CAPTURE SHOP LOCATION */}
<div className="mt-4">
  <button
    type="button"
    onClick={captureShopLocation}
    disabled={loading}
    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
  >
    {loading ? "Capturing Location..." : "Use My Shop Location"}
  </button>

  {formData.latitude != null &&
 formData.longitude != null && (
  <p className="text-green-600 mt-2 text-sm">
    Location Captured: {formData.latitude}, {formData.longitude}
  </p>
)}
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
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
              />
            </div>

            {/* REGISTER BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#171717] py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : `Create ${
                    role === "WHOLESALER"
                      ? "Wholesaler"
                      : role === "DISTRIBUTOR"
                      ? "Distributor"
                      : "Customer"
                  } Account`}
            </button>

          </form>

          {/* LOGIN */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?
            </p>

            <Link
              to="/login"
              className="mt-1 inline-block text-sm font-semibold text-[#e85d04] hover:text-[#c94f00]"
            >
              Login
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;
