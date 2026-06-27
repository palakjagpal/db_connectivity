"use client";

import React from "react";
import Link from "next/link";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Welcome to <span className="text-blue-600">Our App</span>
        </h1>
        <p className="text-gray-600 text-md">
          A secure, fast, and reliable platform to manage your user profile and
          details.
        </p>

        <hr className="border-gray-200" />

        <div className="flex flex-col space-y-3">
          <Link
            href="/login"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md text-center"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold py-3 px-4 border border-gray-300 rounded-lg transition duration-200 text-center"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
/*
export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState("");
  const [success, setSuccess] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const name_regex = /^[a-zA-Z\s-]+$/;
  const email_regex = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;

  const Register = async(e) => {
    e.preventDefault();
    setErr("");
    setSuccess("");
    setLoading(true);

    if(name.trim() === "" || email.trim() === "" || password.trim() === ""){
            setErr("Please enter your details");
            console.log("Please enter your details");
            setLoading(false)
            return;
    }

    if(!name_regex.test(name)){
            setErr("Enter a valid name");
            console.log("Enter a valid name");
            setLoading(false)
            return;
    }

    if(!email_regex.test(email)){
            setErr("Enter a valid email address");
            console.log("Enter a valid email address");
            setLoading(false)
            return;
    }

    try{
      const api = process.env.NEXT_PUBLIC_API_URL;
      const response = await axios.post(`${api}/api/auth/signup`, {
        name, email, password
      } ,{
        headers : {
          'Content-Type' : 'application/json',
        },
      }
      )
      setData(response.data);
      setSuccess("Account Created!!!");
      setName("");
      setEmail("");
      setPassword("");
      setLoading(false)

    }catch(err){
      console.log(err)
      setErr("Something's Wrong...")
      setName("");
      setEmail("");
      setPassword("");
      setSuccess("");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Create an Account</h2>
          <p className="mt-2 text-sm text-gray-600">
            Join us today! It only takes a minute.
          </p>
          {err && (
            <p className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-lg font-medium">{err}</p>
          )}
          {success && (
            <p className="mt-2 text-sm text-green-600 bg-green-50 border border-green-200 p-2 rounded-lg font-medium">{success}</p>
          )}
        </div>

        <form className="space-y-4" onSubmit={Register}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe" value={name}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
              required onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email" value={email}
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
              required onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password" value={password}
              placeholder="••••••••" maxLength={8}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
              required onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg mt-2"
          >
           {
            loading ? "Creating Account" : "Register"
           }
          </button>
        </form>

      </div>
    </div>
  );
}
*/
