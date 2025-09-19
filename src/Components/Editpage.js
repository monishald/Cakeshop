import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import AlertDialog from "./alertDialog";

export default function Editpage() {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        contactnumber: ""
    });
    const [loading, setLoading] = useState(false)
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");
    const api = process.env.REACT_APP_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${api}details`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            }
        })
            .then((res) => res.json())
            .then((resData) => {
                setLoading(false);
                if (resData.success) {
                    // setMessage(resData.message);
                    setData(resData.user)
                    console.log("User data:", resData.user); // You can save user data in state/context
                    // navigate("/"); // Redirect to home or dashboard
                } else {
                    setShowAlert(true);
                    setMessage(resData.message);
                }
            })
            .catch((err) => {
                setLoading(false);
                setShowAlert(true);
                console.log("Error in login:", err);
                setMessage("Trouble in connecting to server");
            });
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        fetch(`${api}update`, {
            method: "POST",
            credentials: "include",
            body: JSON.stringify({
                name: data.name,
                email: data.email,
                password: data.password,
                address: data.address,
                contactnumber: data.contactnumber,
            }),
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            }
        })
            .then((res) => res.json())
            .then((resData) => {
                setLoading(false);
                if (resData.success) {
                    setShowAlert(true);
                    setMessage(resData.message);
                    // setData(resData.user)
                    console.log("User data:", resData.user); // You can save user data in state/context
                    navigate("/editpage"); // Redirect to home or dashboard
                } else {
                    setShowAlert(true);
                    setMessage(resData.message);
                }
            })
            .catch((err) => {
                setLoading(false)
                console.log("Error in login:", err);
                setShowAlert(true);
                setMessage("Trouble in connecting to server");
            });
    }


    return (
        <>
            {loading && (
                <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
                    <div className="w-12 h-12 border-4 border-pink-600 border-dashed rounded-full animate-spin"></div>
                </div>
            )}
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex flex-col pt-24 px-4 sm:px-6">>
                <div className="flex flex-1 justify-center items-center">
                    <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md">
                        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-6">
                            Update Data
                        </h2>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-400"
                                value={data.name}
                                onChange={handleChange}
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-400"
                                value={data.email}
                                onChange={handleChange}
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-400"
                                value={data.password}
                                onChange={handleChange}
                            />

                            <>
                                <input
                                    type="text"
                                    placeholder="Address"
                                    name="address"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-400"
                                    value={data.address}
                                    onChange={handleChange}
                                />
                                <input
                                    type="text"
                                    placeholder="Contact Number"
                                    name="contactnumber"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-400"
                                    value={data.contactnumber}
                                    onChange={handleChange}
                                />
                            </>

                            <div className="flex justify-center">
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-300"
                                >
                                    Update
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
            {showAlert && (
                <AlertDialog
                    message={message}
                    onClose={() => setShowAlert(false)}
                />
            )}
        </>

    );
}


