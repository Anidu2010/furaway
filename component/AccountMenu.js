"use client";

import React, { useState } from "react";
import { LogOut, User, Settings } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/app/fireBase/config";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "@/app/store/authSlice";

const AccountMenu = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const userEmail = useSelector((state) => state.auth.user); // Get user from Redux

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="relative">
      {/* Avatar Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center hover:ring-2 ring-gray-400 transition"
      >
        <User size={24} className="text-gray-600" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
          <div className="px-4 py-2 text-gray-700 text-sm border-b">
            {userEmail || "Guest"}
          </div>
          <button className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 w-full">
            <Settings size={18} className="mr-2" />
            Settings
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-2 text-red-500 hover:bg-red-100 w-full"
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountMenu;
