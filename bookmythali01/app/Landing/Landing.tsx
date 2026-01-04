import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import landingImage from './asset-1/Landing.png';
import logo from './asset-1/BookMyThali-Logo.svg';
import { Shield, Clock, Users, ArrowRight } from 'lucide-react';
import { MessCard } from '@/components/mess-card';
import { BackgroundParticles } from '@/components/background-particles';

export default function Landing() {
  return (
    <div className="min-h-screen bg-transparent font-body text-foreground relative">
      <BackgroundParticles />
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-100 py-4 transition-all duration-300">
        <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Image src={logo} alt="BookMyThali Logo" width={70} height={70} className="object-contain" />
            {/* Logo Text based on design */}
            <span className="text-xl font-bold" style={{ fontFamily: '"Edu NSW ACT Cursive", cursive' }}>
              <span className="text-[#F8943D]">Find</span>
              <span className="text-[#15803D]">My</span>
              <span className="text-[#7ED956]">Thali</span>
            </span>
          </div>

          <div className="hidden space-x-8 md:flex font-medium font-body text-gray-600">
            <Link href="#" className="hover:text-primary transition-colors">Home</Link>
            <Link href="#" className="hover:text-primary transition-colors">About</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="#" className="font-medium text-gray-700 hover:text-primary transition-colors">Login</Link>
            <Link href="#" className="rounded-3xl bg-[#4CAF50] px-6 py-2 font-bold text-white shadow-lg transition hover:bg-[#388E3C] hover:scale-105">
              Register Mess
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto grid items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-12">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="text-4xl font-extrabold leading-tight font-heading text-[#F8943D] sm:text-5xl lg:text-6xl">
            Delicious Homemade<br />
            Meals Delivered to Your
            Door
          </h1>
          <p className="text-lg text-muted-foreground font-body">
            Choose from Veg, Non-Veg, or Both – Certified and Quality Assured Messes
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="rounded-full bg-[#F8943D] px-8 py-3 font-bold text-white shadow-lg transition-transform hover:scale-105 hover:brightness-110">
              Explore Messes
            </button>
            <button className="rounded-full bg-[#4CAF50] px-8 py-3 font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#388E3C]">
              Register Your Mess
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#4CAF50]" />
              Certified Providers
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#4CAF50]" />
              Timely Delivery
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#4CAF50]" />
              Trusted by 1k+
            </div>
          </div>
        </div>

        <div className="relative h-[400px] w-full lg:h-[500px] animate-in fade-in zoom-in duration-1000">
          <Image
            src={landingImage}
            alt="Delicious Homemade Meals"
            fill
            className="object-contain"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </section>

      {/* Mess Spotlight Section */}
      <section className="bg-transparent py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-bold font-heading text-primary sm:text-3xl">Mess Spotlight</h2>
            <Link href="#" className="flex items-center gap-1 font-medium text-[#4CAF50] hover:text-[#388E3C] transition-colors">
              View All Messes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <MessCard
                key={item}
                mess_name="Sharma's Kitchen"
                location="Sadar, Nagpur"
                price="₹1,800"
                rating="4.8"
                reviews="124 reviews"
                per_tiffin_price="per tiffin from ₹30"
                fssai_id="12345678901234"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
