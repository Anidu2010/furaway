"use client";

import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/app/store/authSlice";
import logo1 from "../assets/logo2.png";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiLogOut, FiChevronDown } from "react-icons/fi";
import Image from "next/image";

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -3,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 shadow-xl">
      <motion.div
        className="container mx-auto flex justify-between items-center h-20 px-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Logo */}
        <motion.div variants={itemVariants}>
          <Link href="/">
            <motion.div
              className="flex items-center gap-2"
              whileHover="hover"
              variants={hoverVariants}
            >
              <div className="w-12 h-9 bg-gradient-to-br  rounded-lg flex items-center justify-center">
                <Image alt="logo" src={logo1} width={100} height={100} />
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          className="hidden md:flex gap-8"
          variants={containerVariants}
        >
          {["Home", "About", "Pricing", "Contact"].map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link
                href={`/${
                  item.toLowerCase() === "home" ? "" : item.toLowerCase()
                }`}
              >
                <motion.div
                  className="relative group"
                  whileHover="hover"
                  variants={hoverVariants}
                >
                  <span className="text-gray-300 text-lg font-medium group-hover:text-white transition-colors">
                    {item}
                  </span>
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* User Section */}
        <motion.div className="flex items-center gap-6" variants={itemVariants}>
          {user ? (
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="flex items-center gap-2 cursor-pointer group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
                  <FiUser className="text-white text-lg" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-200 font-medium">Hi, {user}</span>
                  <FiChevronDown className="text-gray-400 group-hover:text-white transition-colors" />
                </div>
              </motion.div>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(239, 68, 68, 0.9)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => dispatch(setUser(""))}
                className="px-5 py-2 flex items-center gap-2 text-white bg-red-600/80 hover:bg-red-600 rounded-lg transition-all focus:outline-none shadow-md"
              >
                <FiLogOut />
                <span>Logout</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/sign-in"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg flex items-center gap-2"
              >
                <FiUser />
                <span>Sign In</span>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </nav>
  );
}
