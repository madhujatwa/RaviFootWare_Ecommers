import { Pencil, Trash2, Package } from "lucide-react";
import { Link } from "react-router-dom";

const ProductTable = ({ products, onDelete }) => {
  if (!products || products.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
          <Package
            size={26}
            className="text-gray-400"
          />
        </div>

        <h3 className="mt-4 text-lg font-semibold text-gray-900">
          No Products Found
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Add your first product to get started.
        </p>

        <Link
          to="/admin/products/add"
          className="mt-5 inline-flex items-center rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e85d04]"
        >
          Add Product
        </Link>

      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[900px] text-left">

          <thead className="border-b border-gray-200 bg-gray-50">

            <tr>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Product
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Brand
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Category
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Wholesale
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Distributor
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                MOQ
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Status
              </th>

              <th className="px-5 py-4 text-xs font-bold uppercase text-gray-500">
                Action
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-gray-100">

            {products.map((product) => (

              <tr
                key={product.id}
                className="transition hover:bg-gray-50"
              >

                {/* PRODUCT */}
                <td className="px-5 py-4">

                  <div>
                    <p className="font-semibold text-gray-900">
                      {product.productName}
                    </p>

                    <p className="mt-1 max-w-[220px] truncate text-xs text-gray-500">
                      {product.description}
                    </p>
                  </div>

                </td>

                {/* BRAND */}
                <td className="px-5 py-4 text-sm text-gray-700">
                  {product.brand || "-"}
                </td>

                {/* CATEGORY */}
                <td className="px-5 py-4 text-sm text-gray-700">
                  {product.category?.categoryName || "-"}
                </td>

                {/* WHOLESALE PRICE */}
                <td className="px-5 py-4">

                  <span className="font-semibold text-gray-900">
                    ₹
                    {Number(
                      product.wholesalePrice || 0
                    ).toLocaleString("en-IN")}
                  </span>

                </td>

                {/* DISTRIBUTOR PRICE */}
                <td className="px-5 py-4">

                  <span className="font-semibold text-gray-900">
                    ₹
                    {Number(
                      product.distributorPrice || 0
                    ).toLocaleString("en-IN")}
                  </span>

                </td>

                {/* MOQ */}
                <td className="px-5 py-4 text-sm text-gray-700">
                  {product.minOrderQty || 0}
                </td>

                {/* STATUS */}
                <td className="px-5 py-4">

                  {product.isActive ? (
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                      Active
                    </span>
                  ) : (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      Inactive
                    </span>
                  )}

                </td>

                {/* ACTION */}
                <td className="px-5 py-4">

                  <div className="flex items-center gap-2">

                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-[#e85d04] hover:text-[#e85d04]"
                      title="Edit Product"
                    >
                      <Pencil size={16} />
                    </Link>

                    <button
                      onClick={() =>
                        onDelete(product.id)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-red-500 hover:text-red-500"
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ProductTable;