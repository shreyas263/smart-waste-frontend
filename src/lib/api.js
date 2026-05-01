import axios from 'axios';

// Empty string uses same origin in dev (Vite proxies /api and /uploads to the backend).
// Set VITE_API_BASE_URL in production when the API is on another host.
const baseURL = import.meta.env.VITE_API_BASE_URL ?? '';

export const api = axios.create({
	baseURL
});

export async function uploadComplaint({ imageFile, location, latitude, longitude }) {
	const formData = new FormData();
	formData.append('image', imageFile);
	if (location) formData.append('location', location);
	if (latitude !== undefined) formData.append('latitude', latitude);
	if (longitude !== undefined) formData.append('longitude', longitude);
	const res = await api.post('/api/complaints', formData, {
		headers: { 'Content-Type': 'multipart/form-data' }
	});
	return res.data;
}

export async function fetchComplaints() {
	const res = await api.get('/api/complaints');
	return res.data;
}

export async function updateComplaint(id, payload) {
	const res = await api.put(`/api/complaints/${id}`, payload);
	return res.data;
}

