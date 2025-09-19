import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Mainimg from '../photos/10002519.png'
import AlertDialog from "./alertDialog";
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainPage() {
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
    const ordernow = () => {
        if (!localStorage.getItem("userid")) {
            setShowAlert(true);
            setMessage("Please login to add items to cart");
            return;
        }
        else {
            navigate('/orderpage')
        }
    }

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
        <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex flex-col">
            {/* Navbar */}

            <Navbar />

            {/* Hero Section */}
            <div className="flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 md:px-20 mt-28 md:mt-32">
                <div className="max-w-lg">
                    <h1 className="text-4xl md:text-5xl font-bold text-pink-700 leading-tight">
                        Delicious Cakes for Every Occasion 🎉
                    </h1>
                    <p className="mt-4 text-gray-700 text-lg">
                        Freshly baked, made with love, and delivered to your doorstep.
                        Celebrate every moment with CakeShop.
                    </p>
                    <button
                        className="mt-6 bg-pink-600 text-white px-6 py-3 rounded-lg text-lg shadow hover:bg-pink-700"
                        // onClick={() => navigate("/cartpage")}
                        onClick={() => ordernow()}
                    >
                        Order Now 🍰
                    </button>
                </div>
                <img
                    src={Mainimg}
                    alt="Cake"
                    className="mt-8 md:mt-0 md:ml-10 w-80 h-80 object-cover rounded-2xl shadow-lg border-4 border-white"
                />
            </div>

            {/* Featured Cakes */}
            <div className="px-6 md:px-20 py-12">
                <h2 className="text-3xl font-bold text-center text-pink-700 mb-8">
                    Featured Cakes 🍩
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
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
                                className={`mt-4 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 rounded-lg"
                    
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

            <Footer />
        </div>
    );
};

