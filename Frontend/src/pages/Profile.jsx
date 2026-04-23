import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { Pencil } from "lucide-react";

function Profile() {
  let { baseUrl, token } = useContext(AuthContext);

  let [user, setUser] = useState(null);

  const colors = ["bg-indigo-600", "bg-red-500", "bg-blue-500", "bg-green-500", "bg-purple-500", "bg-pink-500", "bg-yellow-500", "bg-indigo-500", "bg-teal-500"];

  function getColor(name) {
    if (!name) return "bg-gray-500";

    let hash = 0;

    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash % colors.length)];
  }

  function getInitials(name) {
    if(!name) return "bg-gray-500";

    const words = name.split(" ");

    if(words.length === 1){
      return words[0][0].toUpperCase();
    } else {
      return words[0][0].toUpperCase()+words[1][0].toUpperCase();
    }
  }

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        let res = await axios.get(baseUrl + "/api/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(res);
        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    if (token) fetchProfile();
  }, [token]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* 🔹 SIDEBAR */}
      <div className="w-64 bg-white p-4 shadow-md">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-6 border-b py-2">
          {user?.profileImage ? (
            <img
              src={
                user?.profileImage ||
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgsaRe2zqH_BBicvUorUseeTaE4kxPL2FmOQ&s"
              }
              className="w-10 h-10 rounded-full border-black"
            />
          ) : (
            <div
              className={`w-10 h-10 rounded-full p-2 flex items-center justify-center text-white ${getColor(user?.name)}`}
            >
              {getInitials(user?.name)}
            </div>
          )}
          <div>
            <h2 className="font-semibold">{user?.name}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-3 text-gray-700">
          <p className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Dashboard
          </p>
          <p className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Profile
          </p>
          <p className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Settings
          </p>
        </div>
      </div>

      {/* 🔹 MAIN CONTENT */}
      <div className="flex-1 p-8">
        {/* Greeting */}
        <h1 className="text-2xl font-semibold">Hey, {user?.name} 👋</h1>
        <p className="text-gray-500 mb-6">Welcome back to your dashboard</p>

        {/* Card */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-lg font-semibold mb-4">Profile Overview</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-sm">Name</p>
              <p className="font-medium">{user?.name}</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Contact</p>
              <p className="font-medium">{user?.contact || "N/A"}</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Age</p>
              <p className="font-medium">{user?.age || "N/A"}</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-4">
            <p className="text-gray-500 text-sm">Bio</p>
            <p>{user?.bio || "No bio added"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
