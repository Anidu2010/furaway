"use client";

import React, { useRef } from "react";
import Hero from "@/component/Hero";
import HowItWorks from "@/component/HowWorks";
import BuyingSection from "@/component/BuyingSection";
import { Contact } from "lucide-react";

// Import other components as needed

export default function Home() {
  // Create a ref for the How It Works section
  const howItWorksRef = useRef(null);

  // Function to scroll to the How It Works section
  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <div className="pt-9">
        {/* Pass the scroll function to the Hero component */}
        <Hero scrollToHowItWorks={scrollToHowItWorks} />
      </div>
      <div>
        <BuyingSection />
      </div>
      <div>
        {/* Pass the ref to the HowItWorks component */}
        <HowItWorks sectionRef={howItWorksRef} />
      </div>
      {/* <div>
        <About />
      </div> */}
      {/* <div>
        <Contact />
      </div> */}
    </main>
  );
}
