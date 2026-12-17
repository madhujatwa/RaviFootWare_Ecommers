
import React, { useRef, useState } from "react";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "N/A";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
    });
};

const OrderInvoice = ({ order }) => {
    const invoiceRef = useRef(null);
    const [downloading, setDownloading] = useState(false);

    if (!order) return null;

    const orderItems = Array.isArray(order.items) ? order.items : [];

    const totalQuantity = orderItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const finalAmount = order.finalAmount ?? order.totalAmount ?? 0;

    
const downloadInvoice = async () => {
    const element = invoiceRef.current;

    if (!element || downloading) return;

    try {
        setDownloading(true);

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            windowWidth: 794,
            scrollX: 0,
            scrollY: 0,
        });

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const margin = 10;
        const contentWidth = pageWidth - margin * 2;
        const contentHeight = pageHeight - margin * 2;

        const sourcePageHeight = Math.floor(
            canvas.width * contentHeight / contentWidth
        );

        let sourceY = 0;
        let pageNumber = 0;

        while (sourceY < canvas.height) {
            const currentHeight = Math.min(
                sourcePageHeight,
                canvas.height - sourceY
            );

            const pageCanvas = document.createElement("canvas");
            pageCanvas.width = canvas.width;
            pageCanvas.height = currentHeight;

            const context = pageCanvas.getContext("2d");

            context.drawImage(
                canvas,
                0,
                sourceY,
                canvas.width,
                currentHeight,
                0,
                0,
                canvas.width,
                currentHeight
            );

            const imageData = pageCanvas.toDataURL("image/jpeg", 0.98);

            if (pageNumber > 0) {
                pdf.addPage();
            }

            const imageHeight =
                currentHeight * contentWidth / canvas.width;

            pdf.addImage(
                imageData,
                "JPEG",
                margin,
                margin,
                contentWidth,
                imageHeight
            );

            sourceY += currentHeight;
            pageNumber++;
        }

        pdf.save(
            `FootWare-Invoice-${order.orderNumber || order.id}.pdf`
        );

    } catch (error) {
        console.error("INVOICE PDF ERROR:", error);
        alert("Unable to download invoice. Please try again.");
    } finally {
        setDownloading(false);
    }
};


    return (
        <div className="inline-flex">

            {/* DOWNLOAD BUTTON */}

            <button
                type="button"
                onClick={downloadInvoice}
                disabled={downloading}
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {downloading ? "Generating PDF..." : "Download Invoice PDF"}
            </button>

            {/* PDF CONTENT - HIDDEN FROM NORMAL PAGE VIEW */}

            <div
                ref={invoiceRef}
                style={{
                    position: "fixed",
                    left: "-10000px",
                    top: "0",
                    width: "794px",
                    backgroundColor: "#ffffff",
                    color: "#111827",
                    padding: "40px",
                    zIndex: -1,
                }}
            >

                {/* HEADER */}

                <div className="flex justify-between border-b-2 border-orange-500 pb-6">

                    <div>
                        <h1 className="text-3xl font-extrabold">
                            FOOT<span className="text-orange-500">WARE</span>
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Wholesale Footwear Platform
                        </p>
                    </div>

                    <div className="text-right">
                        <h2 className="text-2xl font-bold">
                            INVOICE
                        </h2>

                        <p className="mt-2 text-sm">
                            Invoice No: FW-INV-{order.id}
                        </p>

                        <p className="text-sm">
                            Date: {formatDate(order.orderedAt)}
                        </p>
                    </div>

                </div>

                {/* ORDER INFORMATION */}

                <div className="mt-8 grid grid-cols-2 gap-8">

                    <div>
                        <h3 className="mb-3 font-bold text-orange-600">
                            BILL TO
                        </h3>

                        <p className="font-semibold">
                            {order.wholesalerName || "Wholesaler"}
                        </p>

                        <p className="mt-2 text-sm">
                            Wholesaler ID: {order.wholesalerId ?? "N/A"}
                        </p>

                        <p className="mt-2 text-sm">
                            Delivery Address: {order.deliveryAddress || "N/A"}
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-3 font-bold text-orange-600">
                            ORDER INFORMATION
                        </h3>

                        <p className="text-sm">
                            Order Number: {order.orderNumber || "N/A"}
                        </p>

                        <p className="mt-2 text-sm">
                            Order Status: {order.status || "N/A"}
                        </p>

                        <p className="mt-2 text-sm">
                            Expected Delivery: {formatDate(order.expectedDelivery)}
                        </p>
                    </div>

                </div>

                {/* PRODUCT TABLE */}

                <div className="mt-10">

                    <table className="w-full border-collapse text-sm">

                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border p-3 text-left">Product</th>
                                <th className="border p-3 text-left">SKU</th>
                                <th className="border p-3 text-left">Variant</th>
                                <th className="border p-3 text-center">Qty</th>
                                <th className="border p-3 text-right">Price</th>
                                <th className="border p-3 text-right">Subtotal</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orderItems.length > 0 ? (
                                orderItems.map((item, index) => {
                                    const quantity = Number(item.quantity || 0);
                                    const price = Number(item.price || 0);

                                    const subtotal =
                                        item.subtotal ?? price * quantity;

                                    return (
                                        <tr
                                            key={item.id || index}
                                            style={{ pageBreakInside: "avoid" }}
                                        >
                                            <td className="border p-3 font-semibold">
                                                {item.productName || "N/A"}
                                            </td>

                                            <td className="border p-3">
                                                {item.sku || "N/A"}
                                            </td>

                                            <td className="border p-3">
                                                {item.color || "N/A"} / {item.size || "N/A"} {item.sizeSystem || ""}
                                            </td>

                                            <td className="border p-3 text-center">
                                                {quantity}
                                            </td>

                                            <td className="border p-3 text-right">
                                                ₹{formatAmount(price)}
                                            </td>

                                            <td className="border p-3 text-right font-semibold">
                                                ₹{formatAmount(subtotal)}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="border p-4 text-center"
                                    >
                                        No products found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

                {/* TOTAL */}

                <div className="mt-8 flex justify-end">

                    <div className="w-72">

                        <div className="flex justify-between border-b py-3">
                            <span>Total Quantity</span>

                            <span className="font-semibold">
                                {totalQuantity} Pairs
                            </span>
                        </div>

                        <div className="flex justify-between border-b py-3">
                            <span>Subtotal</span>

                            <span className="font-semibold">
                                ₹{formatAmount(order.totalAmount)}
                            </span>
                        </div>

                        <div className="flex justify-between py-4 text-lg font-extrabold">
                            <span>Final Amount</span>

                            <span className="text-orange-600">
                                ₹{formatAmount(finalAmount)}
                            </span>
                        </div>

                    </div>

                </div>

                {/* FOOTER */}

                <div className="mt-16 border-t pt-5 text-center">

                    <h3 className="font-bold">
                        Thank you for choosing FootWare!
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                        This invoice is generated electronically.
                    </p>

                </div>

            </div>

        </div>
    );
};

export default OrderInvoice;
