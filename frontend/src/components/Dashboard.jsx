import { Link, useNavigate } from "react-router-dom";
import { config } from "../config";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // Get all entities from config
  const entities = Object.keys(config);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">EPMS</h1>
        <div className="flex items-center gap-4">
          <span>Welcome, {user}!</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Manage</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entities.map((entity) => (
            <Link
              key={entity}
              to={`/manage/${entity}`}
              className="p-6 bg-white rounded shadow hover:shadow-lg transition capitalize font-semibold text-lg"
            >
              {entity}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}