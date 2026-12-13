/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin API service module that provides functions for interacting with the backend API. It includes methods for performing CRUD operations on various resources, tracking visitor analytics, and managing messages. The module handles request preparation, response parsing, and error handling to ensure smooth communication with the server.

*/
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const TOKEN_KEY = "portfolio_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function prepareBody(data) {
  return data instanceof FormData ? data : JSON.stringify(data);
}

async function request(path, options = {}, requiresAuth = false) {
  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;
  const token = requiresAuth ? getToken() : null;

  if (requiresAuth && !token) {
    const error = new Error("Please sign in to continue.");
    error.status = 401;
    throw error;
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (isFormData) {
    headers.delete("Content-Type");
  } else if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    if (response.status === 401 && requiresAuth && token === getToken()) {
      removeToken();
      window.dispatchEvent(new Event("portfolio:unauthorized"));
    }

    const error = new Error(result.message || "Something went wrong.");
    error.status = response.status;
    throw error;
  }

  return result.data;
}

export const adminApi = {
  signup(data) {
    return request("/api/users", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  signin(data) {
    return request("/api/auth/signin", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  getCurrentUser(signal) {
    return request("/api/auth/me", {
      signal,
      cache: "no-store"
    }, true);
  },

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
    }, resource !== "users");
  },

  update(resource, id, data) {
    return request(`/api/${resource}/${id}`, {
      method: "PUT",
      body: prepareBody(data)
    }, true);
  },

  remove(resource, id) {
    return request(`/api/${resource}/${id}`, {
      method: "DELETE"
    }, true);
  },

  getProfile() {
    return request("/api/profile");
  },

  updateProfile(data) {
    return request("/api/profile", {
      method: "PUT",
      body: prepareBody(data)
    }, true);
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
    }, true);
  },

  sendMessage(data) {
    return request("/api/messages", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  getMessages() {
    return request("/api/messages", {
      cache: "no-store"
    }, true);
  },

  updateMessageStatus(id, status) {
    return request(`/api/messages/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status })
    }, true);
  },

  deleteMessage(id) {
    return request(`/api/messages/${id}`, {
      method: "DELETE"
    }, true);
  }
};