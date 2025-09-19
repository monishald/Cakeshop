import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/loginpage");
    };

    const isAdmin = localStorage.getItem("process") === "adminLevel";
    const isLoggedIn = localStorage.getItem("userid");

    return (
        <div className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
            <div className="flex justify-between items-center px-6 py-4 shadow-md bg-white/80 backdrop-blur-md fixed top-0 left-0 w-full z-50">
                {/* Brand / Logo */}
               < h2
                className="text-2xl font-bold text-pink-600 cursor-pointer"
                onClick={() => navigate("/")}
                >
                🎂 CakeShop
            </h2>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-4">
                    {isAdmin && (
                        <button
                            className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-600"
                            onClick={() => navigate("/newProduct")}
                        >
                            Create Product
                        </button>
                    )}
                    <button
                        className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-600"
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>
                    <button
                        className=" bg-pink-600 text-white px-4 py-2 rounded hover: bg-pink-600"
                        onClick={() => navigate("/cartpage")}
                    >
                        Cart
                    </button>
                    <button
                        className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-600"
                        onClick={() => navigate("/orderpage")}
                    >
                        Orders
                    </button>

                    {!isLoggedIn ? (
                        <button
                            className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-600"
                            onClick={() => navigate("/loginpage")}
                        >
                            Login
                        </button>
                    ) : (
                        <button
                                className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-600"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden text-2xl">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-2xl focus:outline-none"
                    >
                        {isOpen ? "✖" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="absolute top-14 left-0 right-0 bg-white text-black shadow-md p-4 flex flex-col items-center space-y-3 sm:hidden">
                    {isAdmin && (
                        <button
                            className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                            onClick={() => {
                                navigate("/newProduct");
                                setIsOpen(false);
                            }}
                        >
                            Create Product
                        </button>
                    )}
                    <button
                        className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                        onClick={() => {
                            navigate("/");
                            setIsOpen(false);
                        }}
                    >
                        Home Page
                    </button>
                    <button
                        className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                        onClick={() => {
                            navigate("/cartpage");
                            setIsOpen(false);
                        }}
                    >
                        Cart Page
                    </button>
                    <button
                        className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                        onClick={() => {
                            navigate("/orderpage");
                            setIsOpen(false);
                        }}
                    >
                        Order Page
                    </button>

                    {!isLoggedIn ? (
                        <button
                            className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                            onClick={() => {
                                navigate("/loginpage");
                                setIsOpen(false);
                            }}
                        >
                            Login
                        </button>
                    ) : (
                        <button
                                className="bg-pink-600 text-white px-4 py-2 rounded w-40 hover:bg-pink-600"
                            onClick={() => {
                                handleLogout();
                                setIsOpen(false);
                            }}
                        >
                            Logout
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Navbar;


 {/* <div className="flex justify-between items-center px-6 py-4 shadow-md bg-white/80 backdrop-blur-md fixed top-0 left-0 w-full z-50">
                <h2
                    className="text-2xl font-bold text-pink-600 cursor-pointer"
                    onClick={() => navigate("/")}
                >
                    🎂 CakeShop
                </h2>
                <div className="flex gap-4">
                    <button
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        onClick={() => navigate("/cartpage")}
                    >
                        Cart
                    </button>
                    <button
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                        onClick={() => navigate("/orderpage")}
                    >
                        Orders
                    </button>
                </div>
            </div> */}