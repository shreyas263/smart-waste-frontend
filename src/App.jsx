import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import UploadForm from "./components/UploadForm";
import ComplaintsPage from "./pages/ComplaintsPage";

export default function App() {
  const { user, logout } = useAuth();

  if (!user) return <Login />;

  return (
    <div className="container py-6 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Smart Waste Management ({user.role})
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </header>

      {/* Citizen View */}
      {user.role === "citizen" && (
        <>
          <UploadForm />
          <ComplaintsPage />
        </>
      )}

      {/* Admin View */}
      {user.role === "admin" && <ComplaintsPage />}

      {/* Worker View */}
      {user.role === "worker" && <ComplaintsPage />}
    </div>
  );
}