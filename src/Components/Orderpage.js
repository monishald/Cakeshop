import React, { useEffect, useState } from 'react'
import Navbar from './Navbar';
import AlertDialog from "./alertDialog";
import Footer from './Footer';

export default function Orderpage() {
    const [ordersData, setOrdersData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${api}getOrders`, {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                if (data.success) {
                    setOrdersData(data.orders);
                } else {
                    setMessage(data.message || "Failed to fetch order");
                    setShowAlert(true);
                }
            })
            .catch((err) => {
                setLoading(false);
                console.error("Error fetching order:", err);
                setMessage("Failed to fetch order");
                setShowAlert(true);
            });
    }, [api]);

    return (
        <>
            {/* Loader */}
            {
                loading && (
                    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                        <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                    </div>
                )
            }

            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex flex-col pt-24 px-4 sm:px-6">
                {/* Page Title */}
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-pink-700">
                    My Orders
                </h1>

                {/* Orders Section */}
                {ordersData.length > 0 ? (
                    <div className="space-y-8">
                        {ordersData.map((order) => (
                            <div
                                key={order._id}
                                className="border p-4 sm:p-6 rounded-xl shadow-md bg-white"
                            >
                                {/* Order Header */}
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-3">
                                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                                        Order: #{order._id}
                                    </h2>
                                    <div className="text-gray-600 text-sm sm:text-base">
                                        <p>
                                            <span className="font-medium">{order.user?.name}</span> (
                                            {order.user?.email})
                                        </p>
                                        <p>{order.user?.address}</p>
                                        <p>{order.user?.contactnumber}</p>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {order.orders.map((p, idx) => (
                                        <li
                                            key={idx}
                                            className="border p-3 rounded-lg shadow-sm bg-gray-50 flex flex-col items-center"
                                        >
                                            {/* Cake Image */}
                                            <img
                                                src={`${api}${p.cakedetails.image.filepath}`}
                                                alt={p.cakedetails.image.filename}
                                                className="w-full h-56 object-contain rounded-lg"
                                            />

                                            {/* Cake Details */}
                                            <p className="mt-3 font-semibold text-center">
                                                {p.cakedetails.cakename} - {p.cakedetails.flavour}
                                            </p>
                                            <p className="text-gray-700">
                                                ₹{p.cakedetails.price} - Qty: {p.quantity}
                                            </p>
                                        </li>
                                    ))}
                                </ul>

                                {/* Order Summary */}
                                <div className="mt-4 text-right font-semibold text-pink-700">
                                    Total: ₹{order.totalAmount} ({order.totalQuantity} items)
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg shadow-md">
                        <p className="text-gray-600 text-lg font-medium">
                            🛒 No Orders found
                        </p>
                    </div>
                )}

                {/* Alerts */}
                {showAlert && (
                    <AlertDialog message={message} onClose={() => setShowAlert(false)} />
                )}
            </div>
            <Footer />
        </>
    );
}
