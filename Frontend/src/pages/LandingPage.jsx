import React from "react";
import { Navbar } from "../components/navbar";
import { HeroSection } from "../components/HeroSection";
import { HowItWorks } from "../components/HowItWorks";
import { Features } from "../components/Features";
import { FinalCTA } from "../components/FinalCTA";
import { Footer } from "../components/Footer";

function LandingPage() {

    return (
        <>
            <Navbar />
            <HeroSection />
            <HowItWorks />
            <Features />
            <FinalCTA />
            <Footer />
        </>
    );
}

export default LandingPage;