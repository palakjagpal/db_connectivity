"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const name_regex = /^[a-zA-Z\s-]+$/;
  const email_regex = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;

  const Register = async (e) => {
    e.preventDefault();
    setErr("");
    setSuccess("");
    setLoading(true);

    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      setErr("Please fill in all details");
      setLoading(false);
      return;
    }
    if (!name_regex.test(name)) {
      setErr("Enter a valid name");
      setLoading(false);
      return;
    }
    if (!email_regex.test(email)) {
      setErr("Enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      const api = process.env.NEXT_PUBLIC_API_URL;
      await axios.post(`${api}/api/auth/signup`, { name, email, password });

      localStorage.setItem('registeredName', name);

      setSuccess("Account Created! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setErr(err.response?.data?.message || "Something went wrong...");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Create an Account
          </h2>
          {err && (
            <p className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-lg">
              {err}
            </p>
          )}
          {success && (
            <p className="mt-2 text-sm text-green-600 bg-green-50 border border-green-200 p-2 rounded-lg">
              {success}
            </p>
          )}
        </div>

        <form className="space-y-4" onSubmit={Register}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
