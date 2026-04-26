import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";

export default function Page() {
  const { entity } = useParams();

  const [data, setData] = useState([]);
  const [form, setForm] = useState({});
  const [id, setId] = useState(null);

  const load = async () => {
    const res = await api.get(`/${entity}`);
    setData(res || []);
  };

  useEffect(() => { load(); }, [entity]);

  const save = async () => {
    if (!form.name) return;

    id
      ? await api.put(`/${entity}/${id}`, form)
      : await api.post(`/${entity}`, form);

    setForm({});
    setId(null);
    load();
  };

  const edit = (item) => {
    setForm(item);
    setId(item._id || item.id);
  };

  const del = async (id) => {
    await api.delete(`/${entity}/${id}`);
    load();
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 capitalize">{entity}</h2>

      {/* Form */}
      <div className="bg-gray-100 p-4 rounded mb-4">
        <input
          className="w-full border p-2 mb-2 rounded"
          placeholder="Name"
          value={form.name || ""}
          onChange={(e) => setForm({ name: e.target.value })}
        />
        <button
          onClick={save}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {id ? "Update" : "Add"}
        </button>
      </div>

      {/* List */}
      {data.map((item) => (
        <div
          key={item._id || item.id}
          className="flex justify-between items-center border p-2 mb-2 rounded"
        >
          <span>{item.name}</span>
          <div>
            <button onClick={() => edit(item)} className="text-blue-600 mr-2">
              Edit
            </button>
            <button onClick={() => del(item._id || item.id)} className="text-red-600">
              Del
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}