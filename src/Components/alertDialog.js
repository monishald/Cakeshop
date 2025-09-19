import React from "react";

const AlertDialog = ({ message, onClose }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
                <h2 className="text-lg font-semibold mb-4 text-pink-600">Alert</h2>
                <p className="mb-6 text-gray-700">{message}</p>
                <button
                    onClick={onClose}
                    className="bg-pink-600 hover:bg--700 text-white px-6 py-2 rounded-lg"
                >
                    OK
                </button>
            </div>
        </div>
    );
};

export default AlertDialog;
