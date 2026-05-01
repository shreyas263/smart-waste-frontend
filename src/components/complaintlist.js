import { useEffect, useState } from "react";
import axios from "axios";

// ⏳ Time ago function
function timeAgo(date) {
    if (!date) return "";
    const diff = Math.floor((Date.now() - new Date(date)) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} mins ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hrs ago`;

    return `${Math.floor(diff / 86400)} days ago`;
}

export default function ComplaintList() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/complaints");

            console.log("DATA FROM BACKEND:", res.data); // 🔥 DEBUG

            setItems(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">All Complaints</h2>

            <div className="grid md:grid-cols-2 gap-4">
                {items.map((item) => (
                    <div key={item._id} className="border p-3 rounded flex gap-3">

                        {/* ✅ FIXED IMAGE URL */}
                        <img
                            src={`http://localhost:5000/${item.image?.replace(/^\/+/, "")}`}
                            alt="waste"
                            className="w-28 h-28 object-cover rounded"
                        />

                        <div className="flex-1">

                            {/* Location + Status */}
                            <div className="flex justify-between">
                                <p className="font-medium">{item.location}</p>
                                <span className="bg-yellow-200 px-2 rounded">
                                    {item.status}
                                </span>
                            </div>

                            {/* Waste Type */}
                            <p className="text-sm mt-1">
                                🗑 <b>{item.wasteType}</b>
                            </p>

                            {/* Priority */}
                            <p className="text-sm">
                                Priority: <b>{item.priority}</b>
                            </p>

                            {/* 📅 Date & Time */}
                            <p className="text-xs text-gray-500 mt-1">
                                📅{" "}
                                {item.createdAt
                                    ? new Date(item.createdAt).toLocaleDateString()
                                    : "No date"}{" "}
                                | ⏰{" "}
                                {item.createdAt
                                    ? new Date(item.createdAt).toLocaleTimeString()
                                    : ""}
                            </p>

                            {/* ⏳ Time Ago */}
                            <p className="text-xs text-gray-400">
                                ⏳ {timeAgo(item.createdAt)}
                            </p>

                        </div>
                    </div>
                ))}

                {!items.length && (
                    <p className="text-center text-gray-600">
                        No complaints found
                    </p>
                )}
            </div>
        </div>
    );
}