"use client";
import { useState } from "react";
import {
  MessageSquare,
  ChevronRight,
  Users,
  Sparkles,
  Download,
  ShieldCheck,
  PenTool,
  Gamepad2,
} from "lucide-react";
import Image from "next/image";
import Qr from "@/assets/keykids-qr.png";
import logo from "@/assets/logo1.jpeg";
import { motion } from "framer-motion";

export default function AboutPage() {
  const [activeSection, setActiveSection] = useState("about");

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  // Floating elements
  const floatingElements = [
    {
      delay: 0,
      duration: 6,
      className:
        "absolute top-10 left-10 w-24 h-24 bg-cyan-500 rounded-full opacity-30 blur-3xl",
    },
    {
      delay: 0.5,
      duration: 7,
      className:
        "absolute bottom-10 right-10 w-32 h-32 bg-blue-600 rounded-full opacity-30 blur-3xl",
    },
    {
      delay: 1,
      duration: 8,
      className:
        "absolute top-40 right-20 w-16 h-16 bg-cyan-400 rounded-full opacity-20 blur-3xl",
    },
    {
      delay: 1.5,
      duration: 9,
      className:
        "absolute bottom-40 left-20 w-20 h-20 bg-blue-700 rounded-full opacity-20 blur-3xl",
    },
  ];

  // Navigation sections
  const sections = [
    {
      id: "about",
      icon: <Users className="w-6 h-6" />,
      title: "About Us",
    },
    {
      id: "download",
      icon: <Download className="w-6 h-6" />,
      title: "Download",
    },
  ];

  return (
    <section className="mt-5 relative bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white py-20 px-6 overflow-hidden min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-black">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
                 linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
               `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating neon elements */}
      {floatingElements.map((element, index) => (
        <div
          key={index}
          style={{
            animation: `float ${element.duration}s infinite ease-in-out ${element.delay}s`,
          }}
          className={element.className}
        />
      ))}

      <div className="w-full max-w-5xl mx-auto z-10">
        {/* Hero text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12 text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-5xl font-bold leading-tight mb-6"
          >
            "දරුවන්ට මතක තබාගන්න ක්‍රමයක් "
            <span className="inline-block align-middle mx-2">
              <Gamepad2 className="w-8 h-8" />
            </span>{" "}
            <motion.span
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              className="text-cyan-400 underline decoration-cyan-400"
            >
              නව ඉගෙනුමක්
            </motion.span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-300 max-w-2xl mx-auto"
          >
            ඔබේ දරුවන්ගේ ආරක්ෂාව සහතික කරමින් ඔවුන්ට ඉගෙනීම විනෝදජනක හා ඵලදායී
            කිරීම සඳහා නිර්මාණය කරන ලද පුංචි පහේ හපන්.
          </motion.p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-8 space-x-4"
        >
          {sections.map((section) => (
            <motion.button
              key={section.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveSection(section.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full transition-all
                ${
                  activeSection === section.id
                    ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/25"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }
              `}
            >
              {section.icon}
              <span className="text-sm font-medium">{section.title}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-8 bg-gray-900/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-900/20"
        >
          <div className="space-y-8">
            {/* About Section */}
            {activeSection === "about" && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-4xl font-extrabold text-cyan-400 mb-4 text-center">
                  About Us
                </h2>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <p className="text-gray-300 text-lg mb-4">
                      At Keyza, we believe quality education should be
                      affordable. That's why we supply original keys for Punchi
                      Pahe and Viduhala.lk — two leading educational platforms
                      in Sri Lanka. While others sell these keys for Rs. 1500,
                      we offer them for just Rs. 1200, helping students and
                      parents save more without compromising quality. Trusted.
                      Reliable. Affordable — that's the Keyza promise.
                    </p>
                    <ul className="space-y-2 text-gray-400">
                      <li className="flex items-center gap-2">
                        <PenTool className="w-5 h-5 text-cyan-500" />
                        Engaging educational content
                      </li>
                      <li className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-blue-500" />
                        Safe learning environment
                      </li>
                      <li className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-cyan-400" />
                        Interactive learning experiences
                      </li>
                    </ul>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="rounded-xl p-6 h-64 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-[300px] h-[300px] bg-gray-700 rounded-xl flex items-center justify-center">
                          <Image
                            className="rounded-xl"
                            src={logo}
                            alt="logo"
                            width={300}
                            height={300}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Download Section */}
            {activeSection === "download" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <h2 className="text-4xl font-extrabold text-cyan-400 mb-4">
                  Get Started Today
                </h2>
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                  {/* QR Code */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white p-4 rounded-2xl shadow-2xl"
                  >
                    <div className="w-64 h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                      <Image
                        className="rounded-xl"
                        src={Qr}
                        alt="logo"
                        width={300}
                        height={300}
                      />
                    </div>
                    <p className="mt-2 text-gray-700">Scan to Download</p>
                  </motion.div>

                  {/* Download Buttons */}
                  <div className="space-y-4">
                    <div className="flex space-x-4 justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg shadow-cyan-500/25"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download Now</span>
                      </motion.button>
                    </div>
                    <p className="text-gray-400">
                      Available for iOS and Android devices. Free to download!
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
      `}</style>
    </section>
  );
}
