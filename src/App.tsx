/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowDown, Shield, Sparkles, Star, Download, Globe, ChevronRight } from 'lucide-react';
import VortexLogo from './components/VortexLogo';
import { ImageWithFallback } from './components/InteractiveMockups';
import Footer from './components/Footer';
import { TUTORIAL_STEPS } from './data';

function ProfileWithFallback() {
  const [profileSrcIndex, setProfileSrcIndex] = useState(0);
  const [profileError, setProfileError] = useState(false);

  const profileSources = [
    '/profile.png',
    '/assets/profile.png',
    '/profile.jpg',
    '/assets/profile.jpg',
    '/avatar.png',
    '/assets/avatar.png',
    '/public/profile.png',
    '/public/assets/profile.png',
  ];

  const handleProfileError = () => {
    if (profileSrcIndex < profileSources.length - 1) {
      setProfileSrcIndex(profileSrcIndex + 1);
    } else {
      setProfileError(true);
    }
  };

  if (profileError) {
    // Return a beautiful generic avatar placeholder
    return (
      <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm" title="Vortex Admin">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={profileSources[profileSrcIndex]}
      alt="Profile"
      onError={handleProfileError}
      className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-sm hover:scale-105 transition-all duration-300"
      referrerPolicy="no-referrer"
    />
  );
}

export default function App() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // Reading parameters from URL
  const [hasCustomKey, setHasCustomKey] = useState<boolean>(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('key')) {
      setHasCustomKey(true);
    }
  }, []);

  // Track active scroll step
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const step of TUTORIAL_STEPS) {
        const element = stepRefs.current[step.id];
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveStep(step.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStep = (id: number) => {
    const element = stepRefs.current[id];
    if (element) {
      const offset = element.offsetTop - 100;
      window.scrollTo({
        top: offset,
        behavior: 'smooth',
      });
      setActiveStep(id);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Setup page scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-terracotta-200 selection:text-terracotta-900 font-sans">
      
      {/* Top Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-terracotta-600 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Header Sticky Navbar */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-40 px-6 py-3 transition-shadow duration-300 hover:shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo Brand left */}
          <div 
            onClick={handleScrollToTop}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Minimalist Logo Mark */}
            <div className="w-9 h-9 rounded-xl bg-terracotta-700 flex items-center justify-center p-1 shadow-md shadow-terracotta-700/20 group-hover:rotate-45 transition-transform duration-500">
              <VortexLogo size="sm" showText={false} animate={true} />
            </div>
            <div>
              <span className="font-display font-black text-sm tracking-widest text-slate-950 uppercase block leading-none">
                VORTEX DIGITAL
              </span>
              <span className="text-[9px] font-sans font-bold tracking-[0.18em] text-terracotta-600 mt-1 block">
                MYANMAR
              </span>
            </div>
          </div>

          {/* Right Controls (Navigation + Profile Picture) */}
          <div className="flex items-center gap-4">
            {/* Quick Platform Jump indicator */}
            <nav className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs font-semibold">
              {TUTORIAL_STEPS.map((step) => (
                <button
                  key={step.id}
                  onClick={() => scrollToStep(step.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    activeStep === step.id
                      ? 'bg-white text-terracotta-700 shadow-sm font-bold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  အဆင့် {step.id}
                </button>
              ))}
            </nav>

            {/* Admin Profile Pic */}
            <ProfileWithFallback />
          </div>
        </div>
      </header>

      {/* Floating Step Navigator for mobile / quick navigation */}
      <div className="fixed right-4 bottom-6 md:right-6 md:bottom-8 z-30 flex flex-col gap-2 bg-white/90 backdrop-blur border border-slate-200 p-2.5 rounded-2xl shadow-xl">
        <span className="text-[8px] font-bold text-center text-slate-400 uppercase tracking-wider select-none border-b border-slate-100 pb-1 mb-1">
          Steps
        </span>
        {TUTORIAL_STEPS.map((step) => (
          <button
            key={step.id}
            onClick={() => scrollToStep(step.id)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold font-sans text-xs transition-all cursor-pointer border ${
              activeStep === step.id
                ? 'bg-terracotta-600 text-white border-terracotta-600 scale-110 shadow-lg shadow-terracotta-600/30'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-950'
            }`}
            title={`Step ${step.id} - ${step.instruction}`}
          >
            {step.id}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* HERO SECTION / MASTHEAD - CLEAN MINIMALISM */}
        <section className="relative bg-white border-b border-slate-200 pt-16 pb-16 px-6 overflow-hidden shadow-sm">
          {/* Subtle elegant background ambient glow */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-50/60 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-50/40 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
            {/* Spinning/hovering Vortex logo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-col items-center p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm"
            >
              <VortexLogo size="lg" showText={true} animate={true} theme="light" />
            </motion.div>

            {/* Title & Tagline Box */}
            <div className="space-y-4">
              {/* Main Prominent Slogan Line 1 */}
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-3xl md:text-5xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 leading-tight px-4 max-w-3xl mx-auto"
              >
                Premium VPN အသုံးပြုနည်းလေးပါ
              </motion.h1>

              {/* Tagline Line 2 (Action trigger) */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-xl md:text-2xl text-slate-500 font-semibold tracking-wide"
              >
                တစ်ဆင့်ချင်းစီလိုက်လုပ်ပေးပါ
              </motion.p>
            </div>

            {/* Scroll down indicator arrow */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex flex-col items-center gap-1.5 text-xs text-slate-400 pt-4 cursor-pointer hover:text-slate-700 transition-colors"
              onClick={() => scrollToStep(1)}
            >
              <span>အောက်သို့ ဆက်သွားရန်</span>
              <ArrowDown size={14} className="text-slate-400" />
            </motion.div>
          </div>
        </section>

        {/* STEP-BY-STEP TUTORIAL CONTAINER */}
        <section className="max-w-5xl mx-auto px-6 mt-16 space-y-12" ref={stepsContainerRef}>
          
          <div className="text-center space-y-2 mb-10">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full border border-terracotta-100">
              Connection Tutorial
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900">
              အဆင့်ဆင့်ချိတ်ဆက်နည်း လမ်းညွှန်ချက်များ
            </h2>
            <p className="text-slate-500 text-xs md:text-sm max-w-md mx-auto">
              အောက်ပါ အဆင့် ၅ ဆင့်အတိုင်း သေချာစွာ တစ်ဆင့်ချင်း လုပ်ဆောင်ပေးပါက VPN အောင်မြင်စွာ ချိတ်ဆက်မိပါမည်။
            </p>
          </div>

          <div className="space-y-10">
            {TUTORIAL_STEPS.map((step, index) => {
              const isEven = index % 2 === 1;
              const isActive = activeStep === step.id;

              return (
                <div
                  key={step.id}
                  ref={(el) => { stepRefs.current[step.id] = el; }}
                  className={`bg-white rounded-3xl p-6 md:p-8 border transition-all duration-500 shadow-sm relative overflow-hidden ${
                    isActive 
                      ? 'border-terracotta-500/80 shadow-xl ring-1 ring-terracotta-100' 
                      : 'border-slate-200/70 hover:border-slate-300'
                  }`}
                >
                  {/* Decorative side tag for active steps */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-terracotta-600" />
                  )}

                  {/* Symmetrical Grid: Text info left, Visual media right */}
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}>
                    
                    {/* Instructions Content - Occupies 7 cols on Desktop */}
                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : ''}`}>
                      
                      {/* Step Header */}
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-xl bg-terracotta-50 text-terracotta-700 font-sans font-extrabold text-sm border border-terracotta-150 shadow-sm flex items-center gap-1">
                          <Sparkles size={12} className="text-terracotta-500" />
                          {step.badge}
                        </span>
                        
                        <span className="text-slate-400 text-xs font-mono select-none">
                          Step {step.id} of 5
                        </span>
                      </div>

                      {/* Prominent Burmese Slogan */}
                      <h3 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 leading-snug">
                        {step.instruction}
                      </h3>

                      {/* Description Paragraph */}
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
                        {step.description}
                      </p>

                      {/* Tips & Hints Container */}
                      {step.hint && (
                        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-slate-700 flex gap-2.5 items-start">
                          <Shield size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                          <div className="space-y-0.5 text-xs">
                            <span className="font-bold text-amber-800">အကြံပြုချက် - </span>
                            <span className="text-slate-600 leading-relaxed">{step.hint}</span>
                          </div>
                        </div>
                      )}

                      {/* Progress button interaction */}
                      <div className="pt-2">
                        {step.id < 5 ? (
                          <button
                            onClick={() => scrollToStep(step.id + 1)}
                            className="text-xs font-bold text-terracotta-600 hover:text-terracotta-800 transition-colors flex items-center gap-1 cursor-pointer group"
                          >
                            <span>အဆင့် {step.id + 1} သို့ ဆက်သွားမည်</span>
                            <ChevronRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-200 inline-block">
                            <span>အားလုံးပြီးပါပြီ။ လုံခြုံစိတ်ချစွာ အသုံးပြုနိုင်ပါပြီ!</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Image / Fallback Mockup Frame - Occupies 5 cols on Desktop */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="bg-slate-50 rounded-2xl p-2 border border-slate-200/40 relative group overflow-hidden shadow-inner flex justify-center items-center">
                        <ImageWithFallback
                          id={step.id}
                          imageFilename={step.imageFilename}
                          onNavigateToStep={scrollToStep}
                        />
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* FOOTER & DOWNLOAD RECONCILIATION */}
      <Footer onScrollToTop={handleScrollToTop} />
    </div>
  );
}
