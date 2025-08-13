"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronRight, Sparkles, Shield, Zap } from "lucide-react";

const BuyingCard = ({
  title,
  name,
  price,
  cutprice,
  features,
  buttonText,
  accentColor,
  icon,
  popular = false,
}) => {
  const colorVariants = {
    blue: {
      gradient: "from-blue-600 to-blue-900",
      border: "border-blue-600/50",
      glow: "shadow-blue-500/20",
      text: "text-blue-400",
      hover: "group-hover:text-blue-300",
      highlight: "bg-blue-600/10",
      buttonGradient: "from-blue-600 to-blue-700",
    },
    cyan: {
      gradient: "from-cyan-600 to-cyan-900",
      border: "border-cyan-600/50",
      glow: "shadow-cyan-500/20",
      text: "text-cyan-400",
      hover: "group-hover:text-cyan-300",
      highlight: "bg-cyan-600/10",
      buttonGradient: "from-cyan-600 to-cyan-700",
    },
    pink: {
      gradient: "from-pink-600 to-pink-900",
      border: "border-pink-600/50",
      glow: "shadow-pink-500/20",
      text: "text-pink-400",
      hover: "group-hover:text-pink-300",
      highlight: "bg-pink-600/10",
      buttonGradient: "from-pink-600 to-pink-700",
    },
  };

  const user = useSelector((state) => state.auth.user);
  const router = useRouter();

  function handlePricing() {
    if (!user) {
      router.push("/sign-up");
    } else {
      router.push("/payment");
    }
  }

  // Card animation variants
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 25px 5px ${
        popular ? "rgba(59, 130, 246, 0.3)" : "rgba(0, 0, 0, 0.1)"
      }`,
    },
  };

  // Feature animation variants
  const featureVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
      },
    }),
    hover: { x: 5 },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={`group bg-gray-900 rounded-3xl border-2 relative overflow-hidden ${
        colorVariants[accentColor].border
      } ${
        popular ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-gray-900" : ""
      }`}
    >
      {/* Background gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${colorVariants[accentColor].gradient} opacity-10`}
      />

      {/* Popular badge */}
      {popular && (
        <div className="absolute -right-12 top-7 rotate-45 bg-blue-600 text-white px-12 py-1 text-sm font-bold shadow-lg">
          MOST POPULAR
        </div>
      )}

      {/* Card content */}
      <div className="p-6 relative z-10">
        <div className="flex items-center mb-4">
          <div
            className={`p-3 rounded-2xl ${colorVariants[accentColor].highlight} ${colorVariants[accentColor].text}`}
          >
            {icon}
          </div>
          <h2
            className={`text-2xl font-bold ml-3 ${colorVariants[accentColor].text}`}
          >
            {title}
          </h2>
        </div>

        <div className="flex items-end gap-2 mb-6">
          <span
            className={`text-3xl font-extrabold ${colorVariants[accentColor].text}`}
          >
            {price}
          </span>
          <span className="text-gray-500 line-through text-lg mb-1">
            රු.{cutprice}
          </span>
        </div>

        <div className="mb-8">
          <ul className="space-y-3">
            {features.map((feature, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={featureVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                className="text-gray-300 flex items-start group/item"
              >
                <Check
                  className={`w-5 h-5 mr-3 mt-0.5 ${colorVariants[accentColor].text} transition-all duration-300 group-hover/item:scale-110`}
                />
                <span className="group-hover/item:text-white transition-colors duration-300">
                  {feature}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.button
          whileHover={{
            scale: 1.03,
            boxShadow: `0 0 20px 5px ${
              accentColor === "blue"
                ? "rgba(59, 130, 246, 0.3)"
                : accentColor === "cyan"
                ? "rgba(6, 182, 212, 0.3)"
                : "rgba(236, 72, 153, 0.3)"
            }`,
          }}
          whileTap={{ scale: 0.97 }}
          onClick={handlePricing}
          className={`w-full relative group/btn overflow-hidden`}
        >
          {/* Button background with gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${colorVariants[accentColor].buttonGradient} rounded-xl`}
          ></div>

          {/* Button glow effect */}
          <div
            className={`absolute -inset-px bg-gradient-to-r ${colorVariants[accentColor].gradient} rounded-xl blur-sm opacity-70 group-hover/btn:opacity-100 transition-opacity`}
          ></div>

          {/* Button text */}
          <div className="relative z-10 px-6 py-3.5 flex items-center justify-center text-white font-bold rounded-xl">
            <span className="mr-2">{buttonText}</span>
            <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
};

const BuyingSection = () => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const plans = [
    {
      title: "Viduhala.lk",
      name: "Payment",
      price: "රු.1000",
      features: [
        "අන්තර්ජාලය හරහා සම්බන්ද වීමට හැකියව ඇත.",
        "මාසික අය කිරීමක් නැත",
        "ශිෂ්‍යත්වය සදහා අවශ්‍යය සියලු පඩ්ම් ආවරණය කරයි",
      ],
      buttonText: "Get Started",
      cutprice: "1500",
      accentColor: "cyan",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "පුංචි පහේ හපන්",
      name: "Payment",
      price: "රු.1200",
      cutprice: "1500",
      features: [
        "App එක Download කර හැකිය",
        "මාසික අය කිරීමක් නැත",
        "ශිෂ්‍යත්වය සදහා අවශ්‍යය සියලු පඩ්ම් ආවරණය කරයි",
        "පෙරහුරු ප්‍රශ්න අතුලත් පේපර් අතුලත්",
      ],
      buttonText: "Choose Plan",
      accentColor: "blue",
      icon: <Sparkles className="w-6 h-6" />,
      popular: true,
    },
    // {
    //   title: "පුංචි පහේ හපන් + Viduhala.lk",
    //   name: "Payment",
    //   price: "රු.2300",
    //   cutprice: "3000",
    //   features: ["App එක සහා Viduhala.lk දෙකම ඇතුලත්ය", "මාසික අය කිරීමක් නැත",

    //   ],
    //   buttonText: "Go Premium",
    //   accentColor: "pink",
    //   icon: <Shield className="w-6 h-6" />,
    // },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const titleVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  if (!hasMounted) return null;

  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background floating elements */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-20 w-64 h-64 bg-blue-700 rounded-full opacity-20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-700 rounded-full opacity-20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-40 left-1/4 w-48 h-48 bg-pink-700 rounded-full opacity-20 blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Section header */}
          <motion.div variants={titleVariants} className="text-center">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
              Choose Your Plan
            </h1>
            <p className="max-w-2xl mx-auto text-gray-400 text-lg">
              Select the perfect package that suits your needs and unlock
              powerful features to enhance your experience.
            </p>
          </motion.div>

          {/* Pricing cards - Changed from grid to flex layout for better centering */}
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mx-auto max-w-5xl">
            {plans.map((plan, index) => (
              <div key={index} className="w-full md:max-w-md">
                <BuyingCard {...plan} />
              </div>
            ))}
          </div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          ></motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BuyingSection;
