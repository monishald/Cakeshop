import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import AlertDialog from "./alertDialog";
import Footer from './Footer';

export default function Loginpage() {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        contactnumber: ""
    });
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        if (isRegister) {
            // Register API call
            fetch(`${api}register`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    password: data.password,
                    address: data.address,
                    contactnumber: data.contactnumber,
                    userLevel: 2
                }),
            })
                .then((res) => res.json())
                .then((resData) => {
                    setLoading(false);
                    if (resData.success) {
                        setMessage(resData.message);
                        setShowAlert(true);
                        setIsRegister(false);
                        navigate("/loginpage");
                    } else {
                        setShowAlert(true);
                        setMessage(resData.message);
                    }
                })
                .catch((err) => {
                    setLoading(false)
                    console.log("Error in registration:", err);
                    setMessage("Trouble in connecting to server");
                    setShowAlert(true);
                });
        } else {
            // Login API call
            fetch(`${api}login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                }),
            })
                .then((res) => res.json())
                .then((resData) => {
                    setLoading(false);
                    if (resData.success) {
                        setMessage(resData.message);
                        setShowAlert(true);
                        localStorage.setItem("userid", resData.user.userid);
                        localStorage.setItem("process", resData.user.level === 1 ? "adminLevel" : "user");
                        navigate("/"); // Redirect to home or dashboard
                    } else {
                        setMessage(resData.message);
                        setShowAlert(true);
                    }
                })
                .catch((err) => {
                    setLoading(false)
                    console.log("Error in login:", err);
                    setMessage("Trouble in connecting to server");
                    setShowAlert(true);
                });
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200">
            {loading && (
                <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                    <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                </div>
            )}

            <div className="flex flex-1 justify-center items-center p-4">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
                        {isRegister ? "Create an Account" : "Welcome Back"}
                    </h2>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {isRegister && (
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                                value={data.name}
                                onChange={handleChange}
                            />
                        )}

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            value={data.email}
                            onChange={handleChange}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                            value={data.password}
                            onChange={handleChange}
                        />

                        {isRegister && (
                            <>
                                <input
                                    type="text"
                                    placeholder="Address"
                                    name="address"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                                    value={data.address}
                                    onChange={handleChange}
                                />
                                <input
                                    type="text"
                                    placeholder="Contact Number"
                                    name="contactnumber"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                                    value={data.contactnumber}
                                    onChange={handleChange}
                                />
                            </>
                        )}

                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-300"
                            >
                                {isRegister ? "Register" : "Login"}
                            </button>
                        </div>
                    </form>

                    <p className="text-sm text-center text-pink-600 mt-4">
                        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
                        <button
                            type="button"
                            className="text-pink-600 hover:underline font-medium"
                            onClick={() => setIsRegister(!isRegister)}
                        >
                            {isRegister ? "Login" : "Register"}
                        </button>
                    </p>
                </div>
            </div>

            {showAlert && (
                <AlertDialog
                    message={message}
                    onClose={() => setShowAlert(false)}
                />
            )}
            <Footer />
        </div>

    );
}
