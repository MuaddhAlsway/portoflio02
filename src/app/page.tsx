"use client";

import { useState, useCallback } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import ProductEcosystem from "@/components/sections/ProductEcosystem";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Capabilities from "@/components/sections/Capabilities";
import Timeline from "@/components/sections/Timeline";
import Numbers from "@/components/sections/Numbers";
import Clients from "@/components/sections/Clients";
import Insights from "@/components/sections/Insights";
import GlobalImpact from "@/components/sections/GlobalImpact";
import Contact from "@/components/sections/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <SmoothScrollProvider>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />
      <ScrollToTop />

      <main>
        <Navbar />
        <Hero />
        <div className="vertical-divider" />
        <Vision />
        <ProductEcosystem />
        <FeaturedWork />
        <Capabilities />
        <Timeline />
        <Numbers />
        <Clients />
        <Insights />
        <GlobalImpact />
        <Contact />
        <Footer />
      </main>
    </SmoothScrollProvider>
  );
}
