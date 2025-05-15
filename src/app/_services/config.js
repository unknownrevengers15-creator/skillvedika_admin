import { getCookie } from "cookies-next";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

// Function to create a custom fetch request with Authorization header if token exists
const fetchWithAuth = async (endpoint, options = {}) => {
  const token = getCookie("authToken"); // Retrieve token from cookies

  const headers = {
    "Content-Type": "application/json",
    ...options.headers, // Spread any additional headers passed in options
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else {
    console.log("Not getting token");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || "GET", // Default to GET if method is not specified
    headers,
    body: options.body ? JSON.stringify(options.body) : null,
  });

  // if (!response.ok) {
  //   throw new Error(`HTTP error! Status: ${response.status}`);
  // }

  return response.json();
};

// Function to create a custom fetch request with Authorization header if token exists
const fetchWithAuthFormdata = async (endpoint, options = {}) => {
  const token = getCookie("authToken"); // Retrieve token from cookies
  const headers = {
    ...options.headers, // Spread any additional headers passed in options
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else {
    console.log("Not getting token");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || "GET", // Default to GET if method is not specified
    headers,
    body: options.body ?? null,
  });
  return response.json();
};

// Public fetch function without token
const fetchPublic = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || "GET", // Default to GET if method is not specified
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : null,
  });
  // if (!response.ok) {
  //   throw new Error(`HTTP error! Status: ${response.status}`);
  // }

  return response.json();
};

export { fetchPublic, fetchWithAuth, fetchWithAuthFormdata };
