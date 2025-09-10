import React, { useState, useEffect } from "react";
import { Mail, Lock, User } from "lucide-react";
import { MdError } from "react-icons/md";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      console.log(username, email, password, confirmPassword);

      if (password != confirmPassword) {
        setError(true);
        setConfirmPassword("");
      } else {
        try {
          const response = await axios.post(
            "http://localhost:5000/api/v1/user/register",
            { username, email, password }
          );
          localStorage.setItem("token", response.data.token);
          toast.success(response.data.message);
          navigate("/");
        } catch (error) {
          if (error.response) {
            toast.error(error.response.data.message);
          } else {
            toast.error("Network connection error");
          }
        }
      }
    } else {
      try {
        const response = await axios.post(
          "http://localhost:5000/api/v1/user/login",
          { email, password }
        );
        localStorage.setItem("token", response.data.token);
        toast.success(response.data.message);
        navigate("/");
      } catch (error) {
        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Network connection error");
        }
      }
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      {/* Auth Card */}
      <div className="bg-[#1E1F29] w-[550px] p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Header */}
        <h4 className="text-gray-400 text-sm mb-2">START FOR FREE</h4>
        <h1 className="text-4xl font-bold text-white mb-2">
          {isRegister ? "Create new account" : "Welcome back"}
          <span className="text-light-accent-red">.</span>
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          {isRegister ? (
            <>
              Already a member?{" "}
              <button
                onClick={() => setIsRegister(false)}
                className="text-light-accent-red hover:underline"
              >
                Log In
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsRegister(true)}
                className="text-light-accent-red hover:underline"
              >
                Register
              </button>
            </>
          )}
        </p>

        {/* Form */}
        <form className="flex flex-col gap-5 justify-between">
          {isRegister && (
            <div className="flex gap-4">
              <div className="relative flex-1">
                <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  placeholder="Username"
                  required
                  value={username}
                  className="w-full pl-10 pr-3 py-4 rounded-xl bg-[#2A2B38] text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              required
              value={email}
              className="w-full pl-10 pr-3 py-4 rounded-xl bg-[#2A2B38] text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              required
              value={password}
              className="w-full pl-10 pr-3 py-4 rounded-xl bg-[#2A2B38] text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {isRegister && (
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                required
                className="w-full pl-10 pr-3 py-4 rounded-xl bg-[#2A2B38] text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          )}
          {error && (
            <div className="flex justify-center gap-1 items-center text-red-500 text-sm">
              <MdError className="text-lg" />
              <p className="">Password and Confirm password should be same</p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="w-1/2 bg-gray-700 text-white py-4 rounded-xl hover:bg-gray-600 transition"
            >
              {isRegister ? "Switch to Login" : "Switch to Register"}
            </button>
            <button
              onClick={(e) => handleSubmit(e)}
              className="w-1/2 bg-light-accent-red/80 text-white text-xl py-4 rounded-md hover:bg-light-accent-red transition"
            >
              {isRegister ? "Create account" : "Log In"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
