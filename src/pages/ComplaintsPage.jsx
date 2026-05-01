import { useCallback, useEffect, useState } from 'react';
import { fetchComplaints, updateComplaint } from '../lib/api.js';
import StatusBadge from '../components/StatusBadge.jsx';
import WasteTypeBadge from '../components/WasteTypeBadge.jsx';
import { useAuth } from '../context/AuthContext';

const statuses = ['Pending', 'Assigned', 'In Progress', 'Completed'];

function complaintImageUrl(imagePath) {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  const base = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5001';
  return `${base}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`;
}

export default function ComplaintsPage() {
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pendings, setPendings] = useState({});
  const [assignees, setAssignees] = useState({});

  const load = useCallback(async () => {
    setError('');
    try {
      setLoading(true);
      const data = await fetchComplaints();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setError('Failed to load complaints');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // 🧑‍💼 Admin update
  async function handleSave(item) {
    try {
      const status = pendings[item._id] ?? item.status;
      const assignedTo = assignees[item._id] ?? item.assignedTo;

      const updated = await updateComplaint(item._id, { status, assignedTo });

      setItems((prev) =>
        prev.map((x) => (x._id === item._id ? updated : x))
      );
    } catch (e) {
      console.error(e);
      alert('Failed to update complaint');
    }
  }

  // 📍 Distance calculation
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) *
      Math.sin(Δλ / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  // 👷 Worker completion
  async function handleComplete(item) {
    try {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;

        const distance = getDistance(
          item.latitude,
          item.longitude,
          latitude,
          longitude
        );

        if (distance > 50) {
          alert("You are not at the complaint location!");
          return;
        }

        const updated = await updateComplaint(item._id, {
          status: "Completed",
          workerLat: latitude,
          workerLng: longitude,
        });

        setItems((prev) =>
          prev.map((x) => (x._id === item._id ? updated : x))
        );

        alert("Work completed successfully ✅");
      });
    } catch (err) {
      console.error(err);
      alert("Error completing task");
    }
  }

  if (loading && !items.length) {
    return <p className="text-center text-gray-600">Loading...</p>;
  }

  if (error) {
    return (
      <div className="text-center">
        <p className="text-red-600">{error}</p>
        <button onClick={load} className="bg-green-500 text-white px-4 py-2">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-4">All Complaints</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item._id} className="border p-3 rounded flex gap-3">
            <img
              src={complaintImageUrl(item.image)}
              alt="waste"
              className="w-28 h-28 object-cover rounded"
            />

            <div className="flex-1">
              <div className="flex justify-between">
                <p>{item.location}</p>
                <StatusBadge status={item.status} />
              </div>

              <WasteTypeBadge
                wasteType={item.wasteType}
                confidence={item.confidence}
              />

              <p className="text-sm">
                Priority: <b>{item.priority}</b>
              </p>

              {/* 🧑‍💼 ADMIN CONTROLS */}
              {user?.role === "admin" && (
                <div className="flex gap-2 mt-2">
                  <select
                    value={pendings[item._id] ?? item.status}
                    onChange={(e) =>
                      setPendings((p) => ({
                        ...p,
                        [item._id]: e.target.value,
                      }))
                    }
                    className="border p-1"
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>

                  <input
                    placeholder="Assign worker"
                    value={assignees[item._id] ?? item.assignedTo ?? ''}
                    onChange={(e) =>
                      setAssignees((a) => ({
                        ...a,
                        [item._id]: e.target.value,
                      }))
                    }
                    className="border p-1"
                  />

                  <button
                    onClick={() => handleSave(item)}
                    className="bg-blue-600 text-white px-2 rounded"
                  >
                    Save
                  </button>
                </div>
              )}

              {/* 👷 WORKER CONTROLS */}
              {user?.role === "worker" && item.status !== "Completed" && (
                <button
                  onClick={() => handleComplete(item)}
                  className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}