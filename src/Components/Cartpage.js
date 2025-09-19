import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import AlertDialog from "./alertDialog";
import Footer from "./Footer";

export default function Cartpage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;

    // ✅ Get user details
    useEffect(() => {
        setLoading(true);
        fetch(`${api}details`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                if (data.success) {
                    setUser(data.user);
                } else {
                    setShowAlert(true);
                    setMessage(data.message);
                }
            })
            .catch((err) => {
                console.error("Error fetching users:", err);
                setLoading(false);
            });
    }, [api]);

    // ✅ Get cart details
    useEffect(() => {
        setLoading(true);
        fetch(`${api}get-order`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                if (data.success) {
                    setCart(data.cart);
                } else {
                    setShowAlert(true);
                    setMessage(data.message);
                }
            })
            .catch((err) => {
                console.error("Error fetching cart:", err);
                setLoading(false);
            });
    }, [api]);

    // ✅ Buy one item
    const handleBuy = (id) => {
        setLoading(true);
        fetch(`${api}buy-order/${id}`, {
            method: "POST",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((resdata) => {
                setLoading(false);
                setShowAlert(true);
                setMessage(resdata.message);

                if (resdata.success) {
                    // remove item from cart
                    setCart((prev) => prev.filter((item) => item._id !== id));
                }
                window.location.reload()
            })
            .catch((err) => {
                console.error("Buy error:", err);
                setLoading(false);
            });
    };

    // ✅ Delete one item
    const handleDelete = (id) => {
        console.log(id)
        setLoading(true);
        fetch(`${api}delete-order/${id}`, {
            method: "DELETE",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((resdata) => {
                console.log(resdata)
                setLoading(false);
                setShowAlert(true);
                setMessage(resdata.message);
                console.log(resdata.message)
                if (resdata.success) {
                    setCart((prev) => prev.filter((item) => item._id !== id));
                }
                //window.location.reload()
            })
            .catch((err) => {
                console.error("Delete error:", err);
                setLoading(false);
            });
    };

    // ✅ Buy all items
    const handleBuyAll = () => {
        setLoading(true);
        fetch(`${api}buy-all`, {
            method: "POST",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((resdata) => {
                setLoading(false);
                setShowAlert(true);
                setMessage(resdata.message);

                if (resdata.success) {
                    setCart([]);
                }
                window.location.reload()
            })
            .catch((err) => {
                console.error("Order error:", err);
                setLoading(false);
            });
    };

    const handleedit = () => {
        navigate("/editpage");
    };

    return (
        <>
            {/* 🔄 Loader */}
            {loading && (
                <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                    <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                </div>
            )}

            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex flex-col pt-24 px-4 sm:px-6">
                {/* ✅ Full height gradient background */}

                {/* Address Details */}
                <h2 className="text-xl sm:text-2xl font-bold text-pink-600">Address Details</h2>
                {user && (
                    <div className="p-4 border rounded-lg shadow-md bg-white w-full max-w-md mb-8 mt-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold">{user.name}</h3>
                            <button
                                className="bg-pink-600 text-white px-3 py-1 rounded hover:bg-pink-700 text-sm sm:text-base"
                                onClick={handleedit}
                            >
                                Edit
                            </button>
                        </div>
                        <p className="text-gray-700 mt-2">{user.address}</p>
                        <p className="text-gray-700 mt-2">{user.email}</p>
                        <p className="text-gray-700 mt-2">{user.contactnumber}</p>
                    </div>
                )}

                {/* Order Details */}
                <h2 className="text-xl sm:text-2xl font-bold text-pink-600">Order Details</h2>

                {cart.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4 ">
                        {cart.map((p) => (
                            <li
                                key={p._id}
                                className="border p-4 rounded-lg shadow bg-white flex flex-col items-center"
                            >
                                <img
                                    src={`${api}${p.cakeid.image.filepath}`}
                                    alt={p.cakeid.image.filename}
                                    className="w-full h-60 object-contain rounded-lg"
                                />

                                <p className="mt-3 font-semibold text-center">
                                    {p.cakeid.cakename} - {p.cakeid.flavour}
                                </p>
                                <p className="text-gray-700">
                                    ₹{p.cakeid.price} - Qty: {p.quantity}
                                </p>

                                <div className="flex space-x-3 mt-3">
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                    <button
                                        onClick={() => handleBuy(p.id)}
                                        className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-1 rounded"
                                    >
                                        Buy Now
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg shadow-md mt-4">
                        <p className="text-gray-600 text-lg font-medium">🛒 Your cart is empty</p>
                    </div>
                )}

                {cart.length > 0 && (
                    <div className="mt-6 flex flex-row justify-between items-end space-y-3">
                        <div className="font-bold text-lg text-pink-600">
                            Total Price = ₹
                            {cart.reduce(
                                (sum, item) => sum + item.cakeid.price * item.quantity,
                                0
                            )}
                        </div>
                        <button
                            className="from-pink-100 via-rose-50 to-pink-200 text-2xl font-bold text-pink-600 cursor-pointer"
                            onClick={handleBuyAll}
                        >
                            Place Order
                        </button>
                    </div>
                )}


                {showAlert && <AlertDialog message={message} onClose={() => setShowAlert(false)} />}
            </div>
            <Footer />
        </>
    );
}
