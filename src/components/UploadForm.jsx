import { useState } from "react";
import axios from "axios";

export default function UploadForm({ onSubmitted }) {
	const [image, setImage] = useState(null);
	const [location, setLocation] = useState("");
	const [coords, setCoords] = useState({ latitude: null, longitude: null });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	// 📍 Get current location
	const handleGetLocation = () => {
		setError("");

		if (!navigator.geolocation) {
			setError("Geolocation not supported");
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(pos) => {
				const { latitude, longitude } = pos.coords;
				setCoords({ latitude, longitude });
				setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
			},
			() => {
				setError("Unable to fetch location. Allow permission.");
			}
		);
	};

	// 🚀 Submit form
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");

		if (!image) {
			setError("Please select an image");
			return;
		}

		if (!location && !coords.latitude) {
			setError("Enter location or use GPS");
			return;
		}

		try {
			setLoading(true);

			const formData = new FormData();
			formData.append("image", image);
			formData.append("location", location);

			if (coords.latitude) {
				formData.append("latitude", coords.latitude);
				formData.append("longitude", coords.longitude);
			}

			const res = await axios.post(
				"http://localhost:5000/api/complaints",
				formData
			);

			console.log(res.data);
			alert("Complaint submitted successfully ✅");

			// Reset form
			setImage(null);
			setLocation("");
			setCoords({ latitude: null, longitude: null });

			onSubmitted?.();

		} catch (err) {
			console.error(err);
			setError("Failed to submit complaint");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="p-6 bg-white rounded shadow-md w-full max-w-md mx-auto mt-6">
			<h2 className="text-xl font-bold mb-4">Report Waste</h2>

			<form onSubmit={handleSubmit} className="space-y-3">

				{/* Image Upload */}
				<input
					type="file"
					onChange={(e) => setImage(e.target.files[0])}
					className="w-full"
					required
				/>

				{/* Image Preview */}
				{image && (
					<img
						src={URL.createObjectURL(image)}
						alt="preview"
						className="w-32 rounded"
					/>
				)}

				{/* Location Input */}
				<input
					type="text"
					placeholder="Enter location"
					value={location}
					onChange={(e) => setLocation(e.target.value)}
					className="border p-2 w-full rounded"
				/>

				{/* GPS Button */}
				<button
					type="button"
					onClick={handleGetLocation}
					className="bg-gray-800 text-white px-3 py-1 rounded text-sm"
				>
					Use Current Location
				</button>

				{/* Show Coordinates */}
				{coords.latitude && (
					<p className="text-xs text-gray-600">
						📍 {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
					</p>
				)}

				{/* Error */}
				{error && <p className="text-red-600 text-sm">{error}</p>}

				{/* Submit */}
				<button
					type="submit"
					disabled={loading}
					className="bg-emerald-600 text-white px-4 py-2 rounded w-full"
				>
					{loading ? "Submitting..." : "Submit Complaint"}
				</button>
			</form>
		</div>
	);
}