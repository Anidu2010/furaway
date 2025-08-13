"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, Sparkles, Zap } from "lucide-react";

const BuyingCard = ({
  title,
  name,
  price,
  cutprice,
  features,
  buttonText,
  popular = false,
}) => {
  const user = useSelector((state) => state.auth.user);
  const router = useRouter();

  function handlePricing() {
    if (!user) {
      router.push("/sign-up");
    } else {
      router.push("/payment");
    }
  }

  return (
    <div
      className={`group bg-gray-900/80 backdrop-blur-lg rounded-3xl border-2 border-cyan-900/20 relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 ${
        popular ? "ring-2 ring-cyan-500 ring-offset-2 ring-offset-gray-900" : ""
      }`}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-600/10 to-blue-900/10" />

      {/* Popular badge */}
      {popular && (
        <div className="absolute -right-12 top-7 rotate-45 bg-cyan-600 text-white px-12 py-1 text-sm font-bold shadow-lg">
          MOST POPULAR
        </div>
      )}

      {/* Card content */}
      <div className="p-6 relative z-10">
        <div className="flex items-center mb-4">
          <div className="p-3 rounded-2xl bg-cyan-600/10 text-cyan-400">
            {popular ? (
              <Sparkles className="w-6 h-6" />
            ) : (
              <Zap className="w-6 h-6" />
            )}
          </div>
          <h2 className="text-2xl font-bold ml-3 text-cyan-400">{title}</h2>
        </div>

        <div className="flex items-end gap-2 mb-6">
          <span className="text-3xl font-extrabold text-cyan-400">{price}</span>
          <span className="text-gray-500 line-through text-lg mb-1">
            රු.{cutprice}
          </span>
        </div>

        <div className="mb-8">
          <ul className="space-y-3">
            {features.map((feature, i) => (
              <li
                key={i}
                className="text-gray-300 flex items-start group/item transition-all duration-300 hover:translate-x-1"
              >
                <Check className="w-5 h-5 mr-3 mt-0.5 text-cyan-400 transition-all duration-300 group-hover/item:scale-110" />
                <span className="group-hover/item:text-white transition-colors duration-300">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handlePricing}
          className="w-full relative group/btn overflow-hidden transform transition-all duration-300 hover:scale-105"
        >
          {/* Button background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl"></div>

          {/* Button glow effect */}
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl blur-sm opacity-70 group-hover/btn:opacity-100 transition-opacity"></div>

          {/* Button text */}
          <div className="relative z-10 px-6 py-3.5 flex items-center justify-center text-white font-bold rounded-xl">
            <span className="mr-2">{buttonText}</span>
            <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </div>
        </button>
      </div>
    </div>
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
      popular: true,
    },
  ];

  // Floating elements - matching About page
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

  if (!hasMounted) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white relative overflow-hidden">
      {/* Background grid pattern - matching About page */}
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

      {/* Floating neon elements - matching About page */}
      {floatingElements.map((element, index) => (
        <div
          key={index}
          style={{
            animation: `float ${element.duration}s infinite ease-in-out ${element.delay}s`,
          }}
          className={element.className}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="space-y-16">
          {/* Section header */}
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Choose Your Plan
            </h1>
            <p className="max-w-2xl mx-auto text-gray-300 text-lg">
              Select the perfect package that suits your needs and unlock
              powerful features to enhance your experience.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mx-auto max-w-5xl">
            {plans.map((plan, index) => (
              <div key={index} className="w-full md:max-w-md">
                <BuyingCard {...plan} />
              </div>
            ))}
          </div>
        </div>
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
};

export default BuyingSection;
