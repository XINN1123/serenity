/*
  SERENITY - MINDFULNESS MEDITATION APP LANDING PAGE
  
  COLOR PALETTE (Soft Aesthetic):
  - Soft Lavender: #B4A5D9
  - Mint Green: #A8E6CF
  - Blush Pink: #FFB7C3
  - Cream: #FFF8F0
  - Deep Purple: #6B5B95
  
  DESIGN APPROACH:
  - Calming, peaceful aesthetic
  - Organic shapes and soft borders
  - Breathing space with generous padding
  - Smooth animations for tranquility
  - Mobile-first responsive
  
  SECTIONS:
  1. Header (Logo + Navigation)
  2. Hero (Split layout with image placeholder)
  3. Features (3 feature cards)
  4. Testimonials (User stories)
  5. Pricing (3-tier pricing)
  6. Footer
*/

"use client"

import { useState } from "react"

export default function SerenityLandingPage() {
  const [activePlan, setActivePlan] = useState("monthly")

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] via-[#F5F0FF] to-[#F0F9FF] font-sans">
      {/* ========== HEADER ========== */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-[#B4A5D9]/20">
        <nav className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="#B4A5D9" opacity="0.3" />
              <circle cx="16" cy="16" r="10" fill="#6B5B95" />
              <circle cx="16" cy="16" r="6" fill="#A8E6CF" opacity="0.6" />
            </svg>
            <span className="text-2xl font-bold text-[#6B5B95]">Serenity</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[#6B5B95] hover:text-[#A8E6CF] transition-colors">
              Features
            </a>
            <a href="#testimonials" className="text-[#6B5B95] hover:text-[#A8E6CF] transition-colors">
              Stories
            </a>
            <a href="#pricing" className="text-[#6B5B95] hover:text-[#A8E6CF] transition-colors">
              Pricing
            </a>
            <button className="px-6 py-2 rounded-full bg-[#6B5B95] text-white hover:bg-[#B4A5D9] transition-all duration-300 shadow-lg hover:shadow-xl">
              Start Free
            </button>
          </div>
        </nav>
      </header>

      {/* ========== HERO SECTION ========== */}
      <section className="px-6 py-20 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-6 px-4 py-2 bg-[#A8E6CF]/20 rounded-full border border-[#A8E6CF]/30">
                <span className="text-sm font-semibold text-[#6B5B95]">🌱 Find Your Inner Peace</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#6B5B95] mb-6 leading-tight text-balance">
                Calm Your Mind,
                <span className="text-[#A8E6CF]"> One Breath</span> at a Time
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                Join thousands who've discovered peace through guided meditation, sleep stories, and mindful breathing
                exercises.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6B5B95] to-[#B4A5D9] text-white font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  Try 7 Days Free
                </button>
                <button className="px-8 py-4 rounded-2xl border-2 border-[#B4A5D9] text-[#6B5B95] font-semibold hover:bg-[#B4A5D9]/10 transition-all duration-300">
                  Watch Demo
                </button>
              </div>

              <div className="mt-10 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-[#6B5B95]">50k+</p>
                  <p className="text-sm text-gray-500">Active Users</p>
                </div>
                <div className="h-12 w-px bg-[#B4A5D9]/30"></div>
                <div>
                  <p className="text-3xl font-bold text-[#6B5B95]">4.9★</p>
                  <p className="text-sm text-gray-500">App Store Rating</p>
                </div>
              </div>
            </div>

            {/* Right: Visual Mockup */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A8E6CF] to-[#B4A5D9] rounded-[3rem] blur-3xl opacity-30 animate-pulse"></div>

                <div className="relative w-[280px] h-[560px] bg-white rounded-[3rem] shadow-2xl border-8 border-[#6B5B95]/10 overflow-hidden">
                  {/* Phone mockup */}
                  <div className="h-full bg-gradient-to-b from-[#B4A5D9]/10 via-[#A8E6CF]/10 to-[#FFB7C3]/10 p-6 flex flex-col">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#6B5B95] to-[#A8E6CF] flex items-center justify-center">
                        <svg
                          className="w-10 h-10 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <p className="text-lg font-semibold text-[#6B5B95]">Daily Meditation</p>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div className="h-16 bg-white/60 backdrop-blur rounded-2xl shadow-sm"></div>
                      <div className="h-24 bg-white/80 backdrop-blur rounded-2xl shadow-md"></div>
                      <div className="h-16 bg-white/60 backdrop-blur rounded-2xl shadow-sm"></div>
                      <div className="h-32 bg-gradient-to-br from-[#B4A5D9]/40 to-[#A8E6CF]/40 backdrop-blur rounded-2xl shadow-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section id="features" className="px-6 py-20 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B5B95] mb-4 text-balance">
              Everything You Need to <span className="text-[#A8E6CF]">Find Peace</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
              Designed by meditation experts, crafted for real results in your daily life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-[#B4A5D9]/10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B4A5D9] to-[#6B5B95] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#6B5B95] mb-3">Guided Meditations</h3>
              <p className="text-gray-600 leading-relaxed">
                Over 500+ expertly guided sessions for sleep, focus, anxiety relief, and personal growth.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-[#A8E6CF]/10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A8E6CF] to-[#6B5B95] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#6B5B95] mb-3">Progress Tracking</h3>
              <p className="text-gray-600 leading-relaxed">
                Monitor your mindfulness journey with detailed insights, streaks, and personal milestones.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-[#FFB7C3]/10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB7C3] to-[#6B5B95] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#6B5B95] mb-3">Sleep Stories</h3>
              <p className="text-gray-600 leading-relaxed">
                Drift off peacefully with calming bedtime stories narrated by soothing voices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section id="testimonials" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B5B95] mb-4 text-balance">
              Real Stories, <span className="text-[#FFB7C3]">Real Transformations</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
              See how Serenity has helped thousands find calm in their busy lives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-[#B4A5D9]/10 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#B4A5D9] to-[#6B5B95] flex items-center justify-center text-white font-bold text-xl">
                  JL
                </div>
                <div>
                  <p className="font-bold text-[#6B5B95]">Jessica Lee</p>
                  <p className="text-sm text-gray-500">Marketing Executive</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#FFB7C3]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">
                "Serenity changed my life. I went from constant anxiety to actually enjoying peaceful moments. The sleep
                stories are magic!"
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-[#A8E6CF]/10 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#A8E6CF] to-[#6B5B95] flex items-center justify-center text-white font-bold text-xl">
                  MR
                </div>
                <div>
                  <p className="font-bold text-[#6B5B95]">Michael Roberts</p>
                  <p className="text-sm text-gray-500">Software Developer</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#FFB7C3]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">
                "As a developer with burnout, Serenity's breathing exercises helped me find balance. 60 days streak and
                counting!"
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-[#FFB7C3]/10 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FFB7C3] to-[#6B5B95] flex items-center justify-center text-white font-bold text-xl">
                  SP
                </div>
                <div>
                  <p className="font-bold text-[#6B5B95]">Sarah Park</p>
                  <p className="text-sm text-gray-500">Teacher</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#FFB7C3]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">
                "My students noticed I'm calmer! Serenity gave me tools to handle classroom stress with grace and
                patience."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PRICING SECTION ========== */}
      <section id="pricing" className="px-6 py-20 bg-gradient-to-b from-white/40 to-[#F5F0FF]/40 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B5B95] mb-4 text-balance">
              Choose Your <span className="text-[#A8E6CF]">Peace Plan</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 text-pretty">
              Start your journey to mindfulness today with our flexible pricing options.
            </p>

            <div className="inline-flex items-center gap-2 p-1 bg-white rounded-full shadow-lg">
              <button
                onClick={() => setActivePlan("monthly")}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activePlan === "monthly"
                    ? "bg-[#6B5B95] text-white shadow-md"
                    : "text-[#6B5B95] hover:bg-[#B4A5D9]/10"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setActivePlan("annual")}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activePlan === "annual" ? "bg-[#6B5B95] text-white shadow-md" : "text-[#6B5B95] hover:bg-[#B4A5D9]/10"
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-[#A8E6CF] text-[#6B5B95] px-2 py-1 rounded-full">Save 30%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#B4A5D9]/20 hover:border-[#B4A5D9]/50 transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#6B5B95] mb-2">Free</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-[#6B5B95]">$0</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-gray-600">Perfect to get started</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">10 guided meditations</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Basic breathing exercises</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Progress tracking</span>
                </li>
              </ul>

              <button className="w-full py-3 rounded-xl border-2 border-[#B4A5D9] text-[#6B5B95] font-semibold hover:bg-[#B4A5D9]/10 transition-all duration-300">
                Get Started
              </button>
            </div>

            {/* Premium Plan (Popular) */}
            <div className="relative bg-gradient-to-br from-[#6B5B95] to-[#B4A5D9] rounded-3xl p-8 shadow-2xl transform scale-105 border-4 border-[#A8E6CF]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#A8E6CF] rounded-full shadow-lg">
                <span className="text-sm font-bold text-[#6B5B95]">MOST POPULAR</span>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">{activePlan === "monthly" ? "$12" : "$8"}</span>
                  <span className="text-white/80">/month</span>
                </div>
                <p className="text-white/90">For serious practitioners</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">500+ guided meditations</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Unlimited sleep stories</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Offline downloads</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">Advanced insights</span>
                </li>
              </ul>

              <button className="w-full py-3 rounded-xl bg-white text-[#6B5B95] font-semibold hover:bg-[#A8E6CF] hover:scale-105 transition-all duration-300 shadow-lg">
                Start 7-Day Trial
              </button>
            </div>

            {/* Lifetime Plan */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#FFB7C3]/20 hover:border-[#FFB7C3]/50 transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#6B5B95] mb-2">Lifetime</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-[#6B5B95]">$299</span>
                  <span className="text-gray-500">/once</span>
                </div>
                <p className="text-gray-600">One-time investment</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Everything in Premium</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Lifetime access</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Priority support</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#A8E6CF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Future updates free</span>
                </li>
              </ul>

              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6B5B95] to-[#B4A5D9] text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Lifetime Access
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="px-6 py-12 bg-[#6B5B95] text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="14" fill="white" opacity="0.2" />
                  <circle cx="16" cy="16" r="10" fill="white" />
                  <circle cx="16" cy="16" r="6" fill="#A8E6CF" />
                </svg>
                <span className="text-2xl font-bold">Serenity</span>
              </div>
              <p className="text-white/80 leading-relaxed">Find your inner peace, one breath at a time.</p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Download
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">© 2025 Serenity. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

/*
  GENERATED BY v0 - Vercel's AI-powered code generator
  
  PRODUCT: Serenity - Mindfulness & Meditation App
  
  This landing page features:
  - Soft aesthetic color palette (lavender, mint, blush, cream)
  - Completely new layout different from previous designs
  - Split hero with phone mockup
  - 3 feature cards with hover animations
  - 3 testimonial cards with ratings
  - Interactive pricing section (monthly/annual toggle)
  - Comprehensive footer
  - Mobile-first responsive design
  - Smooth transitions and modern aesthetics
*/
