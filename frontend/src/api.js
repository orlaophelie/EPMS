const baseURL = "http://localhost:5000/api";

// Helper to handle fetch responses
const handleResponse = (res) => {
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

export const api = {
  get: (url) => fetch(baseURL + url).then(handleResponse),
  post: (url, data) =>
    fetch(baseURL + url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse),
  put: (url, data) =>
    fetch(baseURL + url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse),
  delete: (url) =>
    fetch(baseURL + url, { method: "DELETE" }).then(handleResponse),
};