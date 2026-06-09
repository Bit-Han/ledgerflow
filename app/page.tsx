"use client";

import Navbar from "@/components/component/Navbar";
import HeroSection from "@/components/component/Hero";
import Footer from "@/components/component/Footer";
import Features from "@/components/component/Features";
import Pricings from "@/components/component/Pricings";
import Cta from "@/components/component/Cta";
import Steps from "@/components/component/Steps";
import TrustFeatures from "@/components/component/TrustedFeatured";


export default function LandingPage() {
	return (
		<div className="min-h-screen bg-white">
			{/* Navbar */}
			<Navbar />

			{/* Hero Section */}
			<HeroSection />
			{/* Trusted By */}
			<TrustFeatures />
			{/* Features */}
			<Features />
			{/* Steps */}
			<Steps />
			{/* Pricing */}
			<Pricings />
			{/* CTA */}
			<Cta />
			{/* Footer */}
			<Footer />
		</div>
	);
}
