import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import AlertDialog from "./alertDialog";
import Footer from './Footer';

export default function Newproduct() {
    const [formData, setFormData] = useState({
        cakename: "",
        flavour: "",
        weight: "",
        price: "",
        image: null,
    });
    const navigate = useNavigate();
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;

    // ✅ Handle input change
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image") {
            const file = files[0];
            setFormData({ ...formData, image: file });
            setPreview(URL.createObjectURL(file)); // preview image
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // ✅ Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        const form = new FormData();
        form.append("cakename", formData.cakename);
        form.append("flavour", formData.flavour);
        form.append("weight", Number(formData.weight));
        form.append("price", Number(formData.price));
        form.append("image", formData.image);

        fetch(`${api}create`, {
            method: "POST",
            credentials: "include",
            body: form,
        })
            .then((res) => res.json())
            .then((data) => {
                setLoading(false);
                setMessage(data.message || "Product created successfully!");
                setShowAlert(true);
                //navigate('/')
                // ✅ reset form AFTER success
                // setFormData({
                //     cakename: "",
                //     flavour: "",
                //     weight: "",
                //     price: "",
                //     image: null,
                // });
                setPreview(null); // also clear preview
                e.target.reset(); // clear file input
            })
            .catch((err) => {
                setLoading(false);
                console.error("Error uploading product:", err);
                setMessage("Failed to create product");
                setShowAlert(true);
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
            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex justify-center items-center pt-24 px-4 sm:px-6">
                {/* ✅ Centered Card with white background */}
                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
                    <h2 className="text-2xl font-bold text-center mb-6 text-pink-600">
                        Add New Cake
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Cake Name */}
                        <input
                            type="text"
                            name="cakename"
                            placeholder="Cake Name"
                            value={formData.cakename}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:border-pink-400"
                            required
                        />

                        {/* Flavour */}
                        <input
                            type="text"
                            name="flavour"
                            placeholder="Flavour"
                            value={formData.flavour}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:border-pink-400"
                            required
                        />

                        {/* Weight */}
                        <select
                            name="weight"
                            value={formData.weight}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:border-pink-400"
                            required
                        >
                            <option value="">Select Weight</option>
                            <option value="0.5">0.5 Kg</option>
                            <option value="1">1 Kg</option>
                        </select>

                        {/* Price */}
                        <input
                            type="number"
                            name="price"
                            placeholder="Price (₹)"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:border-pink-400"
                            required
                        />

                        {/* Upload Image */}
                        <div>
                            <label className="block font-semibold mb-2 text-gray-700">
                                Upload Cake Image
                            </label>
                            <input
                                type="file"
                                name="image"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full"
                                required
                            />
                            {preview && (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="mt-4 w-32 h-32 object-cover rounded-lg shadow-md"
                                />
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-semibold transition duration-300"
                        >
                            Add Product
                        </button>
                        <button
                        type="submit"
                        className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-semibold transition duration-300"
                        onClick={()=>navigate('/viewproduct')}
                       >
                        View Product
                    </button>
                    </form>
                </div>
            </div>

            {showAlert && (
                <AlertDialog message={message} onClose={() => setShowAlert(false)} />
            )}

            <Footer />
        </>
        )}
