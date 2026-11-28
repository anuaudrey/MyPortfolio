const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {

  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(!isFormData && {
        "Content-Type": "application/json"
      }),
      ...options.headers
    }
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    const error = new Error(
      result.message || "Something went wrong."
    );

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
      body: JSON.stringify(data)
    });
  },

  update(resource, id, data) {
    return request(`/api/${resource}/${id}`, {
      method: "PUT",
      body: JSON.stringify(data)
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
      body: data instanceof FormData
        ? data
        : JSON.stringify(data)
    });
  },

   // Record visitor activity
  trackVisit(data) {
    return request("/api/analytics/track", {
      method: "POST",
      body: JSON.stringify(data),
      keepalive: true
    });
  },

  // Retrieve portfolio analytics
  getAnalytics(days = 7, signal) {
    return request(`/api/analytics?days=${days}`, {
      signal,
      cache: "no-store"
    });
  }
};