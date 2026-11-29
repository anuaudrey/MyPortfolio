const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function prepareBody(data) {
  return data instanceof FormData ? data : JSON.stringify(data);
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;

  if (isFormData) {
    headers.delete("Content-Type");
  } else if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    const error = new Error(result.message || "Something went wrong.");
    error.status = response.status;
    throw error;
  }

  return result.data;
}

export const adminApi = {
  getAll(resource) {
    return request(`/api/${resource}`);
  },

  getOne(resource, id) {
    return request(`/api/${resource}/${id}`);
  },

  create(resource, data) {
    return request(`/api/${resource}`, {
      method: "POST",
      body: prepareBody(data)
    });
  },

  update(resource, id, data) {
    return request(`/api/${resource}/${id}`, {
      method: "PUT",
      body: prepareBody(data)
    });
  },

  remove(resource, id) {
    return request(`/api/${resource}/${id}`, {
      method: "DELETE"
    });
  },

  getProfile() {
    return request("/api/profile");
  },

  updateProfile(data) {
    return request("/api/profile", {
      method: "PUT",
      body: prepareBody(data)
    });
  },

  trackVisit(data) {
    return request("/api/analytics/track", {
      method: "POST",
      body: JSON.stringify(data),
      keepalive: true
    });
  },

  getAnalytics(days = 7, signal) {
    return request(`/api/analytics?days=${days}`, {
      signal,
      cache: "no-store"
    });
  }
};