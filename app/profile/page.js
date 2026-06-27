"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Profile() {
  const router = useRouter();

  const [user, setUser] = useState(() => {
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("user");
      if (savedUser && savedUser !== "undefined") {
        try {
          return JSON.parse(savedUser);
        } catch (e) {
          console.error("Error parsing user data:", e);
          return null;
        }
      }
    }
    return null;
  });

  useEffect(() => {
    if (!user) {
      console.log("No user session found, redirecting...");
      router.push("/login");
    }
  }, [user, router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (typeof window === "undefined" || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg">Verifying Session...</p>
      </div>
    );
  }

  const displayName =
    user?.name ||
    user?.username ||
    (user?.email
      ? user.email.split("@")[0].charAt(0).toUpperCase() +
        user.email.split("@")[0].slice(1)
      : "User");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6 text-center">
        <div>
          <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {displayName[0]}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
        </div>

        <div className="border-t border-b border-gray-200 py-4 text-left space-y-2">
          <p className="text-sm text-gray-600">
            <strong>Name:</strong> {displayName}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Email:</strong> {user?.email || "N/A"}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
