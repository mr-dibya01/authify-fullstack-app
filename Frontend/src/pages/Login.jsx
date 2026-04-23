import React from "react";
import { assets } from "../assets/asset.js";
import { EyeOff, Eye } from "lucide-react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useState, useContext } from "react";
import GoogleLoginButton from "../components/GoogleLoginButton.jsx";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  let [currentState, setCurrentState] = useState("login");
  let [showPassword, setShowPassword] = useState(false);
  let [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    contact: "",
  });

  let { baseUrl, navigate, setToken } = useContext(AuthContext);
  // console.log("Login.jsx",baseUrl,token);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (currentState === "login") {
        res = await axios.post(baseUrl + "/api/user/login", formData);
      } else {
        res = await axios.post(baseUrl + "/api/user/register", formData);
      }
      console.log(res);
      toast.success(res.data.message);
      if (res.data.token) {
        setToken(res.data.token);
      }
      navigate("/");
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.error);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const changeState = (state) => {
    // console.log(state);
    setCurrentState(state);
    setFormData({
      email: "",
      password: "",
      name: "",
      contact: "",
    });
  };

  return (
    <div className="mt-8 mx-10 h-[80vh] overflow-hidden rounded-lg flex gap-2">
      <img src={assets.lightHouse} alt="lightHouse_image" className="w-[70%]" />
      <form onSubmit={handleSubmit} className="w-[30%] pl-4">
        <h1 className="text-2xl text-center pt-6 pb-4">
          {currentState === "login"
            ? "Sign In Your Account"
            : "Create Your Account"}
        </h1>
        <div className="mt-6">
          <label htmlFor="login" className="text-gray-800">
            Email
          </label>
          <input
            required
            type="text"
            className="mt-1 w-full h-9 rounded bg-gray-200 px-2 py-5 outline-none text-black tracking-wide"
            id="login"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            value={formData.email}
          />
        </div>
        {currentState === "login" ? null : (
          <div className="mt-6">
            <label htmlFor="name" className="text-gray-800">
              Full Name
            </label>
            <input
              required
              type="text"
              className="mt-1 w-full h-9 rounded bg-gray-200 px-2 py-5 outline-none text-black tracking-wide"
              id="name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              value={formData.name}
            />
          </div>
        )}
        <div className="mt-5">
          <label htmlFor="password" className="text-gray-800">
            Password
          </label>
          <div className="mt-1 flex items-center gap-2 bg-gray-200 px-2 rounded">
            <input
              required
              type={showPassword ? "text" : "password"}
              className="w-full h-9 outline-none bg-transparent py-5 text-black tracking-wide"
              id="password"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              value={formData.password}
            />
            <div
              className="hover:cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye /> : <EyeOff />}
            </div>
          </div>
        </div>
        {currentState === "login" ? null : (
          <div className="mt-5">
            <label htmlFor="contact" className="text-gray-800">
              Contact
            </label>
            <div className="mt-1 flex items-center gap-2 bg-gray-200 px-2 rounded">
              <input
                required
                type={showPassword ? "text" : "password"}
                className="w-full h-9 outline-none bg-transparent py-5 text-black tracking-wide"
                id="contact"
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
                value={formData.contact}
              />
              <div
                className="hover:cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              ></div>
            </div>
          </div>
        )}
        <div className="flex justify-between mt-7 text-gray-800">
          <div className="flex items-center gap-1 px-1">
            <input type="checkbox" id="Remember" />
            <label htmlFor="Remember">Remember me</label>
          </div>
          <p>Forgot Password?</p>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-center text-white text-lg w-full py-1 rounded mt-3"
        >
          Sign in
        </button>
        {currentState === "login" ? (
          <p className="text-gray-900 mt-4">
            Don't have an account?{" "}
            <button
              type="button"
              className="text-blue-500 underline"
              onClick={() => changeState("register")}
            >
              Sign up
            </button>
          </p>
        ) : (
          <p className="text-gray-900 mt-4">
            Already have an account?{" "}
            <button
              type="button"
              className="text-blue-500 underline"
              onClick={() => changeState("login")}
            >
              Sign in
            </button>
          </p>
        )}
        <hr className="my-4" />
        <GoogleLoginButton />
      </form>
    </div>
  );
}

export default Login;