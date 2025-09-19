import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AlertDialog from './alertDialog';

export default function ProductEdit() {
    const [formData, setFormData] = useState({
        cakename: "",
        flavour: "",
        weight: "",
        price: "",
        image: null,
    });
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;
    const navigate = useNavigate();
    const [fileName, setFileName] = useState("");
    const { id } = useParams();

    // Fetch product data by id
    useEffect(() => {
        setLoading(true);
        fetch(`${api}get-product/${id}`, {
            method: "GET",
            credentials: "include",
        })
            .then(res => res.json())
            .then(data => {
                setLoading(false);
                if (data.success) {
                    const product = data.cakeproduct;
                    setFormData({
                        cakename: product.cakename || "",
                        flavour: product.flavour || "",
                        weight: product.weight || "",
                        price: product.price || "",
                        image: null, // initial image is null, preview shows old image
                    });
                    if (product.image?.filepath) {
                        setPreview(`${api}${product.image.filepath}`);
                    }
                } else {
                    setMessage(data.message);
                    setShowAlert(true);
                }
            })
            .catch(err => {
                console.error("Error fetching product:", err);
                setLoading(false);
                setMessage("Failed to fetch product");
                setShowAlert(true);
            });
    }, [api, id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image" && files.length > 0) {
            const file = files[0];
            setFormData((prev) => ({ ...prev, image: file }));
            setPreview(URL.createObjectURL(file)); // ✅ Show preview
            setFileName(file.name); // ✅ Store file name
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const form = new FormData();
        form.append("cakename", formData.cakename);
        form.append("flavour", formData.flavour);
        form.append("weight", formData.weight);
        form.append("price", formData.price);
        if (formData.image) form.append("image", formData.image);

        fetch(`${api}update/${id}`, {
            method: "POST",
            body: form,
            credentials: "include",
        })
            .then(res => res.json())
            .then(data => {
                setLoading(false);
                setMessage(data.message);
                setShowAlert(true);
                if (data.success) navigate("/viewproduct");
            })
            .catch(err => {
                console.error("Update error:", err);
                setLoading(false);
                setMessage("Something went wrong while updating");
                setShowAlert(true);
            });
    };

    return (
        <>{loading && (
            <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
            </div>
        )}

            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex justify-center items-center pt-24 px-4 sm:px-6">
                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
                    <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
                        Edit Cake Product
                    </h2>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="cakename"
                            placeholder="Cake Name"
                            value={formData.cakename}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            required
                        />

                        <input
                            type="text"
                            name="flavour"
                            placeholder="Flavour"
                            value={formData.flavour}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            required
                        />

                        <select
                            name="weight"
                            value={formData.weight}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            required
                        >
                            <option value="">Select Weight</option>
                            <option value="0.5">0.5 Kg</option>
                            <option value="1">1 Kg</option>
                        </select>

                        <input
                            type="number"
                            name="price"
                            placeholder="Price (₹)"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            required
                        />

                        <div>
                            <label className="block font-semibold mb-2 text-gray-700">
                                Upload Cake Image
                            </label>

                            {/* Hide default file input */}
                            <input
                                type="file"
                                id="imageUpload"
                                name="image"
                                accept="image/*"
                                onChange={handleChange}
                                className="hidden"
                            />

                            {/* Custom button */}
                            <label
                                htmlFor="imageUpload"
                                className="cursor-pointer bg-pink-500 text-white px-2 py-2 rounded-lg shadow-md hover:bg-pink-600"
                            >
                                Choose Image
                            </label>

                            {/* Show preview + file name if selected */}
                            {preview && (
                                <div className="mt-4 flex items-center gap-4">
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="w-32 h-32 object-cover rounded-lg shadow-md"
                                    />
                                    <p className="text-sm text-gray-700">{fileName}</p>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-semibold transition duration-300"
                        >
                            Update Product
                        </button>

                        <button
                            type="button"
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-semibold transition duration-300"
                            onClick={() => navigate("/viewproduct")}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>

            {showAlert && <AlertDialog message={message} onClose={() => setShowAlert(false)} />}

            <Footer />
        </>
    );
}
