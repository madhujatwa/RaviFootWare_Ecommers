import { useState } from "react";
import {
  Search,
  Eye,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { getUsers } from "../../api/adminApi";

import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUsers();

      console.log("USERS API RESPONSE:", response.data);

      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Blocked"
                  : "Active",
            }
          : user
      )
    );
  };

  const filteredUsers = users.filter((user) => {
  const name = String(user.name || "");
  const email = String(user.email || "");
  const phone = String(user.phone || "");
  const status = String(user.status || "");

  const searchText = String(search || "").toLowerCase();

  const matchesSearch =
    name.toLowerCase().includes(searchText) ||
    email.toLowerCase().includes(searchText) ||
    phone.toLowerCase().includes(searchText);

  const matchesStatus =
    statusFilter === "" || status === statusFilter;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <AdminHeader />

      <div className="flex">

        <AdminSidebar />

        <main className="flex-1 p-8">

          {/* Header */}
          <div className="mb-8">

            <h2 className="text-3xl font-bold text-[#171717]">
              Customers
            </h2>

            <p className="mt-1 text-gray-500">
              Manage all registered customers.
            </p>

          </div>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Total Customers
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#171717]">
                    {users.length}
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#e85d04]">
                  <Users size={21} />
                </div>

              </div>

            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Active Customers
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-green-600">
                    {users.filter(
                      (user) => user.status === "Active"
                    ).length}
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <UserCheck size={21} />
                </div>

              </div>

            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Blocked Customers
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-red-600">
                    {users.filter(
                      (user) => user.status === "Blocked"
                    ).length}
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
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer by name, email or phone..."
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#e85d04] focus:ring-1 focus:ring-[#e85d04]"
                />

              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#e85d04]"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Blocked">Blocked</option>
              </select>

            </div>

          </div>

          {/* Users Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-200 px-6 py-5">

              <h3 className="text-xl font-bold text-[#171717]">
                Customer List
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Showing {filteredUsers.length} customers
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">

                  <tr>

                    <th className="px-6 py-4 font-medium">
                      Customer
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Contact
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Orders
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Total Spent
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

                  {filteredUsers.length > 0 ? (

                    filteredUsers.map((user) => (

                      <tr
                        key={user.id}
                        className="transition hover:bg-gray-50"
                      >

                        {/* Customer */}
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] font-semibold text-white">
                              {(user.name || "U")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>

                              <p className="text-sm font-semibold text-gray-800">
                                {user.name || "Unknown User"}
                              </p>

                              <p className="text-xs text-gray-400">
                                ID: #{user.id}
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* Contact */}
                        <td className="px-6 py-4">

                          <p className="text-sm text-gray-700">
                            {user.email || "NO Email"}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {user.phone || "NO Phone"}
                          </p>

                        </td>

                        {/* Orders */}
                        <td className="px-6 py-4">

                          <span className="font-semibold text-gray-800">
                            {user.orders ?? 0}
                          </span>

                        </td>

                        {/* Total Spent */}
                        <td className="px-6 py-4">

                          <span className="font-semibold text-gray-800">
                            {user.totalSpent ?? 0}
                          </span>

                        </td>

                        {/* Joined */}
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {user.joined||"N/A"}
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              user.status === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {user.status}
                          </span>

                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">

                          <div className="flex items-center justify-center gap-2">

                            {/* View */}
                            <Link
                              to={`/admin/users/${user.id}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-orange-50 hover:text-[#e85d04]"
                              title="View Customer"
                            >
                              <Eye size={18} />
                            </Link>

                            {/* Block / Unblock */}
                            <button
                              onClick={() =>
                                handleToggleStatus(user.id)
                              }
                              className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                                user.status === "Active"
                                  ? "text-red-500 hover:bg-red-50"
                                  : "text-green-600 hover:bg-green-50"
                              }`}
                              title={
                                user.status === "Active"
                                  ? "Block Customer"
                                  : "Unblock Customer"
                              }
                            >
                              {user.status === "Active" ? (
                                <UserX size={18} />
                              ) : (
                                <UserCheck size={18} />
                              )}
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan="7"
                        className="px-6 py-12 text-center"
                      >

                        <Users
                          size={40}
                          className="mx-auto text-gray-300"
                        />

                        <p className="mt-3 font-medium text-gray-600">
                          No customers found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Try changing your search or filter.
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

export default AdminUsers;