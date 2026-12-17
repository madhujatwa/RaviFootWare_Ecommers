import { useState } from "react";
import {
  Search,
  Eye,
  Check,
  X,
  Store,
  UserCheck,
  UserX,
} from "lucide-react";
import { Link } from "react-router-dom";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

import { useEffect } from "react";
import { getWholesalers } from "../../api/adminApi";

const AdminWholesalers = () => {
  const [wholesalers, setWholesalers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // const [search, setSearch] = useState("");
  // const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchWholesalers();
  }, []);

  const fetchWholesalers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getWholesalers();

      console.log("WHOLESALERS API RESPONSE:", response.data);

      setWholesalers(response.data);
    } catch (error) {
      console.error("Failed to fetch wholesalers:", error);
      setError("Failed to load wholesalers.");
    } finally {
      setLoading(false);
    }
  };


  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Approve wholesaler
  const handleApprove = (id) => {
    setWholesalers((prev) =>
      prev.map((wholesaler) =>
        wholesaler.id === id
          ? {
            ...wholesaler,
            status: "Approved",
          }
          : wholesaler
      )
    );
  };

  // Reject wholesaler
  const handleReject = (id) => {
    const confirmReject = window.confirm(
      "Are you sure you want to reject this wholesaler?"
    );

    if (!confirmReject) return;

    setWholesalers((prev) =>
      prev.map((wholesaler) =>
        wholesaler.id === id
          ? {
            ...wholesaler,
            status: "Rejected",
          }
          : wholesaler
      )
    );
  };

  // Block / Unblock
  const handleToggleBlock = (id) => {
    setWholesalers((prev) =>
      prev.map((wholesaler) => {
        if (wholesaler.id !== id) return wholesaler;

        return {
          ...wholesaler,
          status:
            wholesaler.status === "Blocked"
              ? "Approved"
              : "Blocked",
        };
      })
    );
  };

  // Search + Filter
  const filteredWholesalers = wholesalers.filter(
    (wholesaler) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        wholesaler.businessName
          .toLowerCase()
          .includes(searchText) ||
        wholesaler.ownerName
          .toLowerCase()
          .includes(searchText) ||
        wholesaler.email
          .toLowerCase()
          .includes(searchText) ||
        wholesaler.phone.includes(searchText);

      const matchesStatus =
        statusFilter === "" ||
        wholesaler.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  const getStatusClass = (status) => {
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

          {/* Header */}
          <div className="mb-8">

            <h2 className="text-3xl font-bold text-[#171717]">
              Wholesalers
            </h2>

            <p className="mt-1 text-gray-500">
              Manage wholesaler registration and approvals.
            </p>

          </div>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Total */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Total Wholesalers
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#171717]">
                    {wholesalers.length}
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Store size={21} />
                </div>

              </div>

            </div>

            {/* Approved */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Approved
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-green-600">
                    {
                      wholesalers.filter(
                        (w) => w.status === "Approved"
                      ).length
                    }
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <UserCheck size={21} />
                </div>

              </div>

            </div>

            {/* Pending */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Pending Approval
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#e85d04]">
                    {
                      wholesalers.filter(
                        (w) => w.status === "Pending"
                      ).length
                    }
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Store size={21} />
                </div>

              </div>

            </div>

            {/* Blocked */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Blocked
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-red-600">
                    {
                      wholesalers.filter(
                        (w) => w.status === "Blocked"
                      ).length
                    }
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <UserX size={21} />
                </div>

              </div>

            </div>

          </div>

          {/* Filters */}
          <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 md:flex-row">

              {/* Search */}
              <div className="relative flex-1">

                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search business, owner, email or phone..."
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

              </div>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#e85d04]"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Blocked">Blocked</option>
              </select>

            </div>

          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 px-6 py-5">

              <h3 className="text-xl font-bold text-[#171717]">
                Wholesaler List
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Showing {filteredWholesalers.length} wholesalers
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">

                  <tr>

                    <th className="px-6 py-4 font-medium">
                      Business
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Owner
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Contact
                    </th>

                    <th className="px-6 py-4 font-medium">
                      City
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Joined
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                    <th className="px-6 py-4 text-center font-medium">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredWholesalers.length > 0 ? (

                    filteredWholesalers.map(
                      (wholesaler) => (

                        <tr
                          key={wholesaler.id}
                          className="transition hover:bg-gray-50"
                        >

                          {/* Business */}
                          <td className="px-6 py-4">

                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#171717] text-white">
                                <Store size={19} />
                              </div>

                              <div>

                                <p className="text-sm font-semibold text-gray-800">
                                  {
                                    wholesaler.businessName
                                  }
                                </p>

                                <p className="text-xs text-gray-400">
                                  ID: #
                                  {wholesaler.id}
                                </p>

                              </div>

                            </div>

                          </td>

                          {/* Owner */}
                          <td className="px-6 py-4">

                            <p className="text-sm font-medium text-gray-800">
                              {wholesaler.ownerName}
                            </p>

                          </td>

                          {/* Contact */}
                          <td className="px-6 py-4">

                            <p className="text-sm text-gray-700">
                              {wholesaler.email}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              {wholesaler.phone}
                            </p>

                          </td>

                          {/* City */}
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {wholesaler.city}
                          </td>

                          {/* Joined */}
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {wholesaler.joined}
                          </td>

                          {/* Status */}
                          <td className="px-6 py-4">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                                wholesaler.status
                              )}`}
                            >
                              {wholesaler.status}
                            </span>

                          </td>

                          {/* Actions */}
                          <td className="px-6 py-4">

                            <div className="flex items-center justify-center gap-2">

                              {/* View */}
                              <Link
                                to={`/admin/wholesalers/${wholesaler.id}`}
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-orange-50 hover:text-[#e85d04]"
                                title="View Details"
                              >
                                <Eye size={18} />
                              </Link>

                              {/* Pending Actions */}
                              {wholesaler.status ===
                                "Pending" && (
                                  <>
                                    <button
                                      onClick={() =>
                                        handleApprove(
                                          wholesaler.id
                                        )
                                      }
                                      className="flex h-9 w-9 items-center justify-center rounded-lg text-green-600 transition hover:bg-green-50"
                                      title="Approve"
                                    >
                                      <Check size={18} />
                                    </button>

                                    <button
                                      onClick={() =>
                                        handleReject(
                                          wholesaler.id
                                        )
                                      }
                                      className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50"
                                      title="Reject"
                                    >
                                      <X size={18} />
                                    </button>
                                  </>
                                )}

                              {/* Block / Unblock */}
                              {(wholesaler.status ===
                                "Approved" ||
                                wholesaler.status ===
                                "Blocked") && (
                                  <button
                                    onClick={() =>
                                      handleToggleBlock(
                                        wholesaler.id
                                      )
                                    }
                                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${wholesaler.status ===
                                        "Approved"
                                        ? "text-red-500 hover:bg-red-50"
                                        : "text-green-600 hover:bg-green-50"
                                      }`}
                                    title={
                                      wholesaler.status ===
                                        "Approved"
                                        ? "Block Wholesaler"
                                        : "Unblock Wholesaler"
                                    }
                                  >
                                    {wholesaler.status ===
                                      "Approved" ? (
                                      <UserX size={18} />
                                    ) : (
                                      <UserCheck
                                        size={18}
                                      />
                                    )}
                                  </button>
                                )}

                            </div>

                          </td>

                        </tr>

                      )
                    )

                  ) : (

                    <tr>

                      <td
                        colSpan="7"
                        className="px-6 py-12 text-center"
                      >

                        <Store
                          size={40}
                          className="mx-auto text-gray-300"
                        />

                        <p className="mt-3 font-medium text-gray-600">
                          No wholesalers found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Try changing your search or
                          filter.
                        </p>

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default AdminWholesalers;