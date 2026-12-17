import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Check,
  X,
  UserX,
  UserCheck,
} from "lucide-react";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const WholesalerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("Pending");

  // Dummy wholesaler data
  const wholesaler = {
    id,
    businessName: "Patel Shoes Mart",
    ownerName: "Amit Patel",
    email: "amit@patelshoes.com",
    phone: "+91 9876501234",

    businessType: "Footwear Wholesaler",

    gstNumber: "23ABCDE1234F1Z5",

    address: {
      street: "45 MG Road",
      city: "Bhopal",
      state: "Madhya Pradesh",
      pincode: "462001",
    },

    joined: "28 Aug 2026",

    description:
      "We deal in wholesale footwear products and supply shoes to retailers across Madhya Pradesh.",
  };

  // Approve
  const handleApprove = () => {
    setStatus("Approved");
  };

  // Reject
  const handleReject = () => {
    const confirmReject = window.confirm(
      "Are you sure you want to reject this wholesaler?"
    );

    if (confirmReject) {
      setStatus("Rejected");
    }
  };

  // Block / Unblock
  const handleToggleBlock = () => {
    if (status === "Blocked") {
      setStatus("Approved");
    } else {
      setStatus("Blocked");
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-orange-100 text-orange-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Blocked":
        return "bg-gray-200 text-gray-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Back */}
          <button
            onClick={() => navigate("/admin/wholesalers")}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#e85d04]"
          >
            <ArrowLeft size={18} />
            Back to Wholesalers
          </button>

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#171717] text-white">
                <Store size={30} />
              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#171717]">
                  {wholesaler.businessName}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Wholesaler ID: #{wholesaler.id}
                </p>

              </div>

            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusClass()}`}
            >
              {status}
            </span>

          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* LEFT */}
            <div className="space-y-6 lg:col-span-2">

              {/* Business Information */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <Store
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Business Information
                  </h3>

                </div>

                <div className="grid grid-cols-1 gap-6 px-6 py-6 md:grid-cols-2">

                  <div>

                    <p className="text-xs text-gray-400">
                      Business Name
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {wholesaler.businessName}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      Business Type
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {wholesaler.businessType}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      GST Number
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {wholesaler.gstNumber}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      Registration Date
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {wholesaler.joined}
                    </p>

                  </div>

                </div>

              </div>

              {/* Owner Information */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <User
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Owner Information
                  </h3>

                </div>

                <div className="grid grid-cols-1 gap-6 px-6 py-6 md:grid-cols-2">

                  <div className="flex items-start gap-3">

                    <User
                      size={18}
                      className="mt-1 text-gray-400"
                    />

                    <div>

                      <p className="text-xs text-gray-400">
                        Owner Name
                      </p>

                      <p className="mt-1 font-semibold text-gray-800">
                        {wholesaler.ownerName}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-start gap-3">

                    <Mail
                      size={18}
                      className="mt-1 text-gray-400"
                    />

                    <div>

                      <p className="text-xs text-gray-400">
                        Email
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {wholesaler.email}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-start gap-3">

                    <Phone
                      size={18}
                      className="mt-1 text-gray-400"
                    />

                    <div>

                      <p className="text-xs text-gray-400">
                        Phone
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {wholesaler.phone}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* Address */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <MapPin
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Business Address
                  </h3>

                </div>

                <div className="px-6 py-6">

                  <p className="text-sm text-gray-700">
                    {wholesaler.address.street}
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {wholesaler.address.city},{" "}
                    {wholesaler.address.state}
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    PIN: {wholesaler.address.pincode}
                  </p>

                </div>

              </div>

              {/* Description */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5">

                  <FileText
                    size={20}
                    className="text-[#e85d04]"
                  />

                  <h3 className="text-lg font-bold text-[#171717]">
                    Business Description
                  </h3>

                </div>

                <div className="px-6 py-6">

                  <p className="text-sm leading-6 text-gray-600">
                    {wholesaler.description}
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="space-y-6">

              {/* Approval */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="border-b border-gray-200 px-6 py-5">

                  <h3 className="text-lg font-bold text-[#171717]">
                    Account Management
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Manage wholesaler account status.
                  </p>

                </div>

                <div className="space-y-3 px-6 py-6">

                  {/* Pending */}
                  {status === "Pending" && (
                    <>
                      <button
                        onClick={handleApprove}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                      >
                        <Check size={18} />
                        Approve Wholesaler
                      </button>

                      <button
                        onClick={handleReject}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        <X size={18} />
                        Reject Wholesaler
                      </button>
                    </>
                  )}

                  {/* Approved */}
                  {status === "Approved" && (
                    <button
                      onClick={handleToggleBlock}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <UserX size={18} />
                      Block Wholesaler
                    </button>
                  )}

                  {/* Blocked */}
                  {status === "Blocked" && (
                    <button
                      onClick={handleToggleBlock}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      <UserCheck size={18} />
                      Unblock Wholesaler
                    </button>
                  )}

                  {/* Rejected */}
                  {status === "Rejected" && (
                    <button
                      onClick={handleApprove}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      <Check size={18} />
                      Approve Again
                    </button>
                  )}

                </div>

              </div>

              {/* Status Information */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="border-b border-gray-200 px-6 py-5">

                  <h3 className="text-lg font-bold text-[#171717]">
                    Account Status
                  </h3>

                </div>

                <div className="space-y-4 px-6 py-6">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      Current Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass()}`}
                    >
                      {status}
                    </span>

                  </div>

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      Wholesaler ID
                    </span>

                    <span className="text-sm font-semibold text-gray-800">
                      #{wholesaler.id}
                    </span>

                  </div>

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      Registered
                    </span>

                    <span className="text-sm font-semibold text-gray-800">
                      {wholesaler.joined}
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default WholesalerDetails;