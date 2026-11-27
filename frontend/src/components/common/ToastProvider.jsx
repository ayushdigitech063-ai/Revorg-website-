"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: {
          background: "#103B25",
          color: "#FAF6EE",
          fontSize: "12px",
          fontWeight: "500",
          borderRadius: "14px",
          border: "1px solid rgba(197, 185, 159, 0.3)",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15)",
          padding: "10px 16px",
        },
        success: {
          iconTheme: {
            primary: "#C5B99F",
            secondary: "#103B25",
          },
        },
        error: {
          style: {
            background: "#450a0a",
            color: "#fee2e2",
            border: "1px solid #991b1b",
          },
          iconTheme: {
            primary: "#ef4444",
            secondary: "#fee2e2",
          },
        },
      }}
    />
  );
}
