import React, { useEffect, useState } from 'react'
import { redirect, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import AlertDialog from "./alertDialog";
import Footer from './Footer';

export default function Viewproduct() {
    const navigate = useNavigate();
    const [cakeList, setCakeList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const [view, setView] = useState([]);

    const api = process.env.REACT_APP_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${api}get-product`, {
            method: "GET",
            credentials: "include",
        }).then((res) => res.json())
            .then((data) => {
                setLoading(false);
                const updatedProducts = data.cakeproduct.map((item) => ({
                    ...item,
                    quantity: 1, // ✅ ensure quantity default
                }));
                console.log(updatedProducts)
                setCakeList(updatedProducts);
            })
            .catch((err) => {
                setLoading(false)
                console.error("Error uploading product:", err);
                setShowAlert(true);
                setMessage("Failed to create product");
            });
    }, [])

    const handleDeletepro = (id) => {
        setLoading(true);
        fetch(`${api}delete-product/${id}`, {
            method: "DELETE",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((resdata) => {
                setLoading(false);
                setShowAlert(true);
                setMessage(resdata.message);
                if (resdata.success) {
                    setView((prev) => prev.filter((item) => item._id !== id));
                }
                window.location.reload()
            })
            .catch((err) => {
                console.error("Delete error:", err);
                setLoading(false);
            });
    };

    return (
        <>
            {loading && (
                <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                    <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                </div>
            )}

            <Navbar />

            {/* ✅ Full screen gradient background */}
            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 pt-24 px-4 sm:px-6">
                <h2 className="text-xl sm:text-2xl font-bold text-pink-600 mb-6">
                    Product Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                    {cakeList.length > 0 &&
                        cakeList.map((cake, i) => (
                            <div
                                key={cake._id}
                                className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition w-80"
                            >
                                {/* Cake Image */}
                                <img
                                    src={`${api}${cake.image.filepath}`}
                                    alt={cake.image.filename}
                                    className="w-full h-40 object-cover rounded-lg"
                                />

                                {/* Cake Details */}
                                <h3 className="text-lg font-bold mt-3">{cake.name}</h3>
                                <p className="text-gray-600">Flavor: {cake.flavour}</p>
                                <p className="text-gray-600">Weight: {cake.weight}</p>
                                <p className="text-gray-800 font-semibold">
                                    Price: ₹{cake.price}
                                </p>

                                {/* Quantity Selector */}
                                <div className="flex items-center mt-3">
                                    <label className="mr-2 text-sm font-medium">Quantity:</label>
                                    <select
                                        value={cake.quantity}
                                        onChange={(e) => {
                                            const updatedList = [...cakeList];
                                            updatedList[i].quantity = Number(e.target.value);
                                            setCakeList(updatedList);
                                        }}
                                        className="border rounded px-2 py-1"
                                    >
                                        {[1, 2, 3, 4, 5].map((q) => (
                                            <option key={q} value={q}>
                                                {q}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex gap-3 mt-4">
                                    <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg"
                                        onClick={() => navigate(`/productedit/${cake.id}`)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="flex-1 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg"
                                        onClick={() => handleDeletepro(cake.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            <Footer />
        </>
    );
}

