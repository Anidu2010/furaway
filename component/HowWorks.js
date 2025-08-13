"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HowItWorks({ sectionRef }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Download",
      description:
        "ඔබේ දරුවාගේ ඉගෙනීම විනෝදයෙන් පිරවීමට – දැන්ම Punchi Pahe Hapan Download කරගන්න 🎉",
      icon: "📝",
    },
    {
      title: "Viduhala.lk",
      description:
        "ඔබේ දරුවාගේ අධ්‍යාපනයට විශ්වාසයෙන් යුතු සහායදෙන්න – දැන්ම Viduhala.lk වෙබ් අඩවියට පිවිසෙන්න! 🎓📚",
      icon: "📊",
    },
    {
      title: "Subjects",
      description:
        "සිසුන්ට අවශ්‍ය සියලුම විෂයයන්, සියලුම පාඩම්, එක්ම තැනක – ඉගෙනීමට නව අත්දැකීමක්! ",
      icon: "📚",
    },
    {
      title: "Learn & Play",
      description:
        "ක්‍රීඩා කරමින් ඉගෙන ගන්න – අපගේ විනෝදජනක ඉගෙනුම් ක්‍රීඩාත්මක ක්‍රමයන් සමඟ!",
      icon: "🎮",
    },
  ];

  return (
    <div ref={sectionRef} className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <div className="h-1 w-24 bg-blue-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={`rounded-lg p-6 cursor-pointer transition-all ${
                activeStep === index
                  ? "bg-purple-700"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
              whileHover={{ scale: 1.03 }}
              onClick={() => setActiveStep(index)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="text-4xl mb-4"
                animate={{
                  rotate: activeStep === index ? [0, -10, 10, -10, 10, 0] : 0,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {step.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-2 text-blue-400">
                {step.title}
              </h3>
              <p className="text-gray-300">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="bg-gray-800 p-8 rounded-xl">
            <div className="flex flex-col md:flex-row items-center">
              <motion.div
                className="md:w-1/2 mb-6 md:mb-0 md:pr-8"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-blue-400">
                  {steps[activeStep].title}
                </h3>
                <p className="text-gray-300 mb-6">
                  {steps[activeStep].description}
                </p>
                <div className="flex space-x-4">
                  <motion.button
                    className="px-6 py-2 bg-blue-500 text-white rounded-full font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Download Now
                  </motion.button>

                  <Link href="/about" passHref>
                    <motion.button
                      className="px-6 py-2 border border-blue-400 text-blue-400 rounded-full font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn More
                    </motion.button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                className="md:w-1/2 relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-purple-600 rounded-2xl p-6 relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 right-0 w-32 h-32 -mt-10 -mr-10 bg-purple-500 rounded-full opacity-50"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 90, 180, 270, 360],
                    }}
                    transition={{
                      duration: 20,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  />
                  <div className="relative z-10">
                    <div className="text-5xl mb-4">
                      {steps[activeStep].icon}
                    </div>
                    <h4 className="text-xl font-bold mb-2">
                      {steps[activeStep].title}
                    </h4>
                    <p className="text-purple-100">
                      {steps[activeStep].description}
                    </p>
                  </div>
                </div>

                <motion.div
                  className="absolute -bottom-6 -right-6 text-7xl"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0, -5, 0],
                  }}
                  transition={{
                    duration: 5,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  ✏️
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="text-gray-400 mb-6">
            Join thousands of parents who trust our educational app for their
            children
          </p>
          <motion.button
            className="px-8 py-3 bg-blue-500 text-white rounded-full font-medium text-lg"
            whileHover={{ scale: 1.05, backgroundColor: "#4299e1" }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
          </motion.button>
        </motion.div> */}
      </div>
    </div>
  );
}
