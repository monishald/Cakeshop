import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar';
import AlertDialog from "./alertDialog";

export default function Homepage() {
    const navigate = useNavigate();
    const api = process.env.REACT_APP_URL;
    const [cakeList, setCakeList] = useState([]);
    const [user, setUser] = useState({
        // userid:"",
        // cakeid:"",
        quantity: ""
    });
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        setLoading(true);
        fetch(`${api}get-product`, {
            method: "GET",
            credentials: "include",
        }).then((res) => res.json())
            .then((data) => {
                setLoading(false);
                data.cakeproduct.map((item, index) => {
                    return item.quantity = 1;
                })
                setCakeList(data.cakeproduct)
            })
            .catch((err) => {
                setLoading(false)
                console.error("Error uploading product:", err);
                setShowAlert(true);
                setMessage("Failed to create product");
            });
    }, [])

    const addToCart = (cake) => {
        if (!localStorage.getItem("userid")) {
            setShowAlert(true);
            setMessage("Please login to add items to cart");
            return;
        }
        setLoading(true);
        fetch(`${api}addcart`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                userid: user._id,     // ✅ from logged in user
                cakeid: cake._id,     // ✅ from cake
                quantity: cake.quantity, // ✅ from selected quantity
            }),
        })
            .then((res) => res.json())
            .then((resData) => {
                if (resData.success) {
                    setLoading(false);
                    setMessage(resData.message);
                    setShowAlert(true);
                    console.log("Cart updated:", resData.order);
                } else {
                    setMessage(resData.message);
                    setShowAlert(true);
                }
            })
            .catch((err) => { console.error("Error adding to cart:", err); setLoading(false) });
    };

    return (
        <div>
            {loading && (
                <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                    <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                </div>
            )}
            <Navbar />
            <div className='flex flex-wrap gap-6 m-2 relative' style={{top:"80px"}}>
                {cakeList.length > 0 && cakeList.map((cake, i) =>
                    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition w-80">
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
                        <p className="text-gray-800 font-semibold">Price: ₹{cake.price}</p>

                        {/* Quantity Selector */}
                        <div className="flex items-center mt-3">
                            <label className="mr-2 text-sm font-medium">Quantity:</label>
                            <select
                                onChange={(e) => cake.quantity = Number(e.target.value)}  // 👈 ensure Number
                                className="border rounded px-2 py-1"
                            >
                                {[1, 2, 3, 4, 5].map((q) => (
                                    <option key={q} value={q}>
                                        {q}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {/* Add to Cart */}
                        <button
                            onClick={() => addToCart(cake)}
                            //disabled={!user}
                            className={`w-full mt-3 py-2 rounded-lg transition bg-green-600 text-white hover:bg-green-700"
                    
                                }`}
                        >
                            Add to Cart
                        </button>
                    </div>)}
            </div>
            {showAlert && (
                <AlertDialog
                    message={message}
                    onClose={() => setShowAlert(false)}
                />
            )}
        </div >

    )
}
