"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import HowItWorks from "./HowWorks";
import hero from "@/assets/hero.jpg";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import Link from "next/link";

const Hero = ({ scrollToHowItWorks }) => {
  const [isFirstVisit, setIsFirstVisit] = useState(true);
  const user = useSelector((state) => state.auth.user);
  const router = useRouter();

  useEffect(() => {
    const visited = localStorage.getItem("visitedHero");
    if (visited) {
      setIsFirstVisit(false);
    } else {
      localStorage.setItem("visitedHero", "true");
    }
  }, []);

  const handleClick = () => {
    scrollToHowItWorks();
  };

  function handlePricing() {
    if (!user) {
      router.push("/sign-up");
    } else {
      router.push("/about");
    }
  }

  return (
    <section className="relative bg-[#111827] text-white py-20 px-7 overflow-hidden">
      {/* Floating Neon Elements */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-24 h-24 bg-[#00AEEF] opacity-30 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ y: [0, 15, 0], scale: [1, 1.05, 1] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute bottom-20 right-10 w-32 h-32 bg-[#4CA8FF] opacity-30 blur-3xl rounded-full"
      />

      <div className="container mx-auto flex flex-col lg:flex-row items-center">
        {/* Left Text Content */}
        <motion.div
          initial={isFirstVisit ? { opacity: 0, x: -50 } : false}
          animate={isFirstVisit ? { opacity: 1, x: 0 } : false}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 text-center lg:text-left z-10"
        >
          <h1 className="text-5xl md:text-5xl font-bold leading-5 mb-6">
            "දරුවන්ට මතක තබාගන්න ක්‍රමයක් "
            <span className="inline-block align-middle mx-2">
              <Gamepad2 className="w-8 h-8" />
            </span>{" "}
            <motion.span
              initial={isFirstVisit ? { scale: 0.9 } : false}
              animate={isFirstVisit ? { scale: 1 } : false}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              className="text-[#00AEEF] underline decoration-[#4CA8FF]"
            >
              නව ඉගෙනුමක්
            </motion.span>
          </h1>

          <p className="text-lg text-gray-300 mb-8 max-w-lg">
            ශිෂ්‍යත්ව විභාගය සදහාම නිර්මාණය කළ, දරුවන්ට විනෝදාත්මකව ඉගෙනීමට
            උපකාරී App එකක්!
          </p>

          <button
            onClick={handlePricing}
            className="relative bg-gradient-to-r from-[#00AEEF] to-[#4CA8FF] hover:from-[#4CA8FF] hover:to-[#00AEEF] text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-[#00AEEF]/50 focus:outline-none focus:ring-4 focus:ring-[#4CA8FF]"
          >
            Download Now
          </button>
          <button
            onClick={handleClick}
            className="relative bg-gradient-to-r ml-3 border border-[#00AEEF] hover:bg-[#4CA8FF] text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-[#00AEEF]/50 focus:outline-none focus:ring-4 focus:ring-[#4CA8FF]"
          >
            How it Works
          </button>
        </motion.div>

        {/* Right AI-Generated Image */}
        <motion.div
          initial={isFirstVisit ? { opacity: 0, x: 50 } : false}
          animate={isFirstVisit ? { opacity: 1, x: 0 } : false}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:w-1/2 mt-10 lg:mt-0 flex justify-center z-10"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={hero}
              alt="AI Generated Art"
              width={200}
              height={300}
              className=" w-full rounded-2xl shadow-xl  backdrop-blur-md"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
