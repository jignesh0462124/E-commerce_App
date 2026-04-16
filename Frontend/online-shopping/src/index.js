import React from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

const LOCAL_API_ORIGIN = "http://localhost:8080";
const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL || LOCAL_API_ORIGIN
).replace(/\/+$/, "");

const rewriteApiUrl = (url) => {
  if (typeof url !== "string") {
    return url;
  }

  if (!url.startsWith(LOCAL_API_ORIGIN)) {
    return url;
  }

  return `${API_BASE_URL}${url.slice(LOCAL_API_ORIGIN.length)}`;
};

const originalFetch = window.fetch.bind(window);
window.fetch = (input, init) => {
  if (typeof input === "string") {
    return originalFetch(rewriteApiUrl(input), init);
  }

  if (input instanceof Request) {
    const rewrittenUrl = rewriteApiUrl(input.url);
    if (rewrittenUrl !== input.url) {
      return originalFetch(new Request(rewrittenUrl, input), init);
    }
  }

  return originalFetch(input, init);
};

axios.interceptors.request.use((config) => {
  if (typeof config.url === "string") {
    config.url = rewriteApiUrl(config.url);
  }

  return config;
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <App />
  </BrowserRouter>
);
