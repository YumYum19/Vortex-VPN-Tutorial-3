import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Copy, Clipboard, Plus, Check, Play, Shield, Smartphone, HelpCircle, RefreshCw, Sparkles, ExternalLink } from 'lucide-react';

// Define the custom VLESS key as standard demo data
export const DEMO_VLESS_KEY = "vless://d51b639b-82fb-436f-848b-f02026259dcd@fyru.pro:443?type=tcp&security=reality&pbk=JE1OUJOKeYgV2-z0a2-qETEG4LplEsp0OOf-yLPEnA&fp=chrome&sni=www.amazon.com&sid=94df14&spx=%2F#Reality-33ik347c-VortexPremium";

// -------------------------------------------------------------
// Component 1: Play Store / App Download Mockup (Step 1)
// -------------------------------------------------------------
export function Step1DownloadMockup() {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);

  const startDownload = () => {
    if (downloadState !== 'idle') return;
    setDownloadState('downloading');
    setProgress(0);
  };

  useEffect(() => {
    if (downloadState === 'downloading') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setDownloadState('completed');
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [downloadState]);

  const resetDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadState('idle');
    setProgress(0);
  };

  return (
    <div className="w-full bg-[#0f0f10] text-white p-6 rounded-2xl border border-stone-800 shadow-2xl font-sans select-none overflow-hidden max-w-sm mx-auto">
      {/* Play Store Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-800">
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <Smartphone size={14} className="text-stone-500" />
          <span>Google Play Store Mockup</span>
        </div>
        {downloadState === 'completed' && (
          <button 
            onClick={resetDownload}
            className="text-stone-500 hover:text-terracotta-400 p-1 rounded-md hover:bg-stone-900 transition-colors"
            title="Reset Simulation"
          >
            <RefreshCw size={12} />
          </button>
        )}
      </div>

      {/* App Info Area */}
      <div className="flex gap-4 items-start">
        {/* Hiddify Icon */}
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg p-2 flex-shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#3b5998]">
            <g transform="translate(10, 15) scale(0.8)">
              {/* Vertical bars representing "Hi" bar chart logo in original */}
              <rect x="5" y="45" width="14" height="25" rx="4" fill="#3b5998" />
              <rect x="25" y="25" width="14" height="45" rx="4" fill="#3b5998" />
              <path d="M 45 10 h 14 v 60 h -14 Z" fill="#3b5998" className="origin-bottom scale-y-110" />
            </g>
          </svg>
        </div>

        {/* Title & Author */}
        <div className="flex-grow">
          <h3 className="font-semibold text-lg leading-tight text-stone-100">Hiddify</h3>
          <p className="text-xs text-blue-400 font-medium mt-0.5">UnboundTechCo</p>
          <p className="text-[10px] text-stone-500 mt-1">Contains Ads • In-app purchases</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-1 text-center py-4 my-2 border-y border-stone-900 text-stone-300">
        <div>
          <span className="block text-xs font-semibold">4.6 ★</span>
          <span className="text-[9px] text-stone-500 uppercase">131K reviews</span>
        </div>
        <div className="border-x border-stone-900">
          <span className="block text-xs font-semibold">5M+</span>
          <span className="text-[9px] text-stone-500 uppercase">Downloads</span>
        </div>
        <div>
          <span className="block text-xs font-semibold">E</span>
          <span className="text-[9px] text-stone-500 uppercase">Everyone</span>
        </div>
      </div>

      {/* Dynamic Button / Progress */}
      <div className="mt-4">
        {downloadState === 'idle' && (
          <button
            onClick={startDownload}
            className="w-full bg-[#01875f] hover:bg-[#00704e] text-white font-medium text-sm py-2.5 px-4 rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Download size={16} />
            <span>Install (ဒေါင်းလုဒ်ဆွဲရန် နှိပ်ပါ)</span>
          </button>
        )}

        {downloadState === 'downloading' && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-stone-400 px-1">
              <span>Downloading from Google Play...</span>
              <span className="font-semibold text-[#01875f]">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#01875f] rounded-full"
                style={{ width: `${progress}%` }}
                layout
              />
            </div>
          </div>
        )}

        {downloadState === 'completed' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-emerald-400 justify-center font-medium bg-emerald-950/20 py-1.5 rounded-lg border border-emerald-900/40">
              <Check size={14} />
              <span>Installed Successfully! (သွင်းပြီးပါပြီ)</span>
            </div>
            
            <a
              href="https://play.google.com/store/apps/details?id=app.hiddify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-stone-800 hover:bg-stone-700 text-white font-medium text-xs py-2 px-4 rounded-full transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View on Play Store</span>
              <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>

      {/* External download buttons for desktop / cross platform compatibility */}
      <div className="mt-4 pt-4 border-t border-stone-900 flex justify-center gap-2">
        <a 
          href="https://github.com/hiddify/hiddify-next/releases/latest/download/Hiddify-Android-Universal.apk"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-stone-400 hover:text-terracotta-400 bg-stone-900 px-2 py-1 rounded border border-stone-800 transition-all flex items-center gap-1"
        >
          <span>Direct APK</span>
          <Download size={10} />
        </a>
        <a 
          href="https://apps.apple.com/us/app/hiddify/id624773177"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-stone-400 hover:text-terracotta-400 bg-stone-900 px-2 py-1 rounded border border-stone-800 transition-all flex items-center gap-1"
        >
          <span>App Store</span>
          <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component 2: Key Copy Mockup (Step 2)
// -------------------------------------------------------------
interface Step2KeyMockupProps {
  customKey?: string;
}

export function Step2KeyMockup({ customKey }: Step2KeyMockupProps) {
  return (
    <div className="w-full bg-[#18181b] text-stone-100 p-5 rounded-2xl border border-stone-800 shadow-2xl font-sans select-none max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-3 text-xs text-stone-400">
        <span className="flex items-center gap-1">
          <Shield size={14} className="text-terracotta-400" /> VPN Key Example (ဥပမာပြသချက်)
        </span>
        <span className="bg-stone-800 px-2 py-0.5 rounded text-[10px] text-stone-300 font-mono">VLESS KEY</span>
      </div>

      <div className="relative group">
        <div className="bg-stone-950 p-4 rounded-xl border border-stone-800/80 font-mono text-xs break-all relative text-stone-400 max-h-36 overflow-y-auto select-none pointer-events-none">
          <span className="text-terracotta-400">vless://</span>
          <span>vortex-premium-secured-connection-key-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx@sg-node.vortexvpn.myanmar:443?type=tcp&security=reality#Reality-VortexPremium</span>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Instruction text (Crucial detail to make sure user knows they should copy their own key, not this demo) */}
      <div className="mt-4 text-center space-y-1">
        <p className="text-xs text-stone-300 font-medium">
          "လူကြီးမင်း ဝယ်ယူရရှိထားသော VPN Key ကို ကူးယူပါ"
        </p>
        <p className="text-[10px] text-stone-500 leading-relaxed font-sans">
          (သင်ဝယ်ယူထားသော VPN Key စာတန်းကို အစအဆုံး အပြည့်အစုံ Copy ကူးယူထားရန် ဖြစ်ပါသည်။ ဤနေရာမှ Copy ကူးရန် မဟုတ်ပါ)
        </p>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component 3: Hiddify App Main Screen with "+" Highlight (Step 3)
// -------------------------------------------------------------
interface Step3MockupProps {
  onPlusClick?: () => void;
}

export function Step3Mockup({ onPlusClick }: Step3MockupProps) {
  return (
    <div className="w-full bg-[#121318] text-white p-5 rounded-2xl border border-stone-800 shadow-2xl font-sans select-none max-w-sm mx-auto overflow-hidden">
      {/* Phone status bar */}
      <div className="flex justify-between items-center text-[10px] text-stone-500 mb-4 px-1">
        <span>Vortex Premium</span>
        <div className="flex gap-1.5 items-center">
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* Hiddify Mock Navbar */}
      <div className="flex justify-between items-center pb-3 border-b border-stone-900">
        <div className="flex items-center gap-2">
          {/* Logo element */}
          <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center p-0.5">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#3b5998]">
              <g transform="translate(10, 15) scale(0.8)">
                <rect x="5" y="45" width="14" height="25" rx="4" fill="#3b5998" />
                <rect x="25" y="25" width="14" height="45" rx="4" fill="#3b5998" />
                <rect x="45" y="10" width="14" height="60" rx="4" fill="#3b5998" />
              </g>
            </svg>
          </div>
          <span className="font-semibold text-sm tracking-wide">Hiddify</span>
          <span className="bg-stone-900 text-stone-500 text-[8px] font-mono px-1 py-0.5 rounded">4.1.1</span>
        </div>
        
        {/* Top-right menu buttons */}
        <div className="flex items-center gap-3">
          <button className="text-stone-400 p-1 rounded hover:bg-stone-900">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          
          {/* Highlighting the "+" Button */}
          <div className="relative">
            <button
              onClick={onPlusClick}
              className="bg-terracotta-600 hover:bg-terracotta-700 text-white p-2 rounded-xl transition-all shadow-lg shadow-terracotta-600/30 cursor-pointer relative z-10"
              title="Click the plus icon!"
            >
              <Plus size={18} />
            </button>
            {/* Pulsing ring indicator around plus button */}
            <span className="absolute -inset-1.5 rounded-xl border border-terracotta-500 animate-ping opacity-75" />
          </div>
        </div>
      </div>

      {/* Center connection button mockup */}
      <div className="flex flex-col items-center justify-center py-12 text-center opacity-40">
        <div className="w-24 h-24 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center mb-4">
          <svg viewBox="0 0 100 100" className="w-10 h-10 text-stone-600"><g transform="translate(10, 15) scale(0.8)"><rect x="5" y="45" width="14" height="25" rx="4" fill="currentColor"/><rect x="25" y="25" width="14" height="45" rx="4" fill="currentColor"/><rect x="45" y="10" width="14" height="60" rx="4" fill="currentColor"/></g></svg>
        </div>
        <p className="text-xs text-stone-500">Tap to connect</p>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-terracotta-400 font-medium">
          ညာဘက်အပေါ်ဒေါင့်ရှိ ဤ <span className="bg-terracotta-950/40 px-1 py-0.5 rounded border border-terracotta-800 font-bold">+</span> အား နှိပ်ပါ
        </p>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component 4: Clipboard Option Select Mockup (Step 4)
// -------------------------------------------------------------
interface Step4MockupProps {
  onClipboardClick?: () => void;
}

export function Step4Mockup({ onClipboardClick }: Step4MockupProps) {
  return (
    <div className="w-full bg-[#121318] text-white p-5 rounded-2xl border border-stone-800 shadow-2xl font-sans select-none max-w-sm mx-auto overflow-hidden relative">
      {/* Background faded elements to represent the screen behind */}
      <div className="opacity-10 pointer-events-none pb-12">
        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-sm">Hiddify</span>
          <Plus size={16} />
        </div>
        <div className="flex flex-col items-center py-4">
          <div className="w-16 h-16 rounded-full bg-stone-700" />
        </div>
      </div>

      {/* Popup Overlay Menu simulating step 4 */}
      <div className="absolute inset-0 bg-black/60 flex items-end justify-center">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full bg-[#181920] border-t border-stone-800 rounded-t-3xl p-5"
        >
          <div className="w-8 h-1 bg-stone-700 rounded-full mx-auto mb-4" />
          <h4 className="text-xs font-semibold text-stone-400 mb-3 px-1">Import VPN Configurations</h4>
          
          {/* List of 3 options */}
          <div className="grid grid-cols-3 gap-3 mb-2">
            {/* Card 1: Scan QR */}
            <div className="bg-stone-900/50 hover:bg-stone-900 p-3 rounded-2xl border border-stone-900 text-center flex flex-col items-center gap-2 opacity-50 cursor-not-allowed">
              <div className="w-10 h-10 bg-stone-800 rounded-xl flex items-center justify-center text-stone-400">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 7h3v3H7zm7 0h3v3h-3zm0 7h3v3h-3zm-7 0h3v3H7z" /></svg>
              </div>
              <span className="text-[10px] text-stone-400">Scan QR</span>
            </div>

            {/* Card 2: Clipboard - HIGHLIGHTED */}
            <div className="relative">
              <button
                onClick={onClipboardClick}
                className="w-full bg-gradient-to-b from-terracotta-900/40 to-terracotta-950/60 hover:from-terracotta-900/60 hover:to-terracotta-950/80 p-3 rounded-2xl border-2 border-terracotta-500 text-center flex flex-col items-center gap-2 cursor-pointer shadow-lg shadow-terracotta-500/10 active:scale-95 transition-all"
              >
                <div className="w-10 h-10 bg-terracotta-600 rounded-xl flex items-center justify-center text-white">
                  <Clipboard size={20} />
                </div>
                <span className="text-[10px] font-bold text-white">Clipboard</span>
              </button>
              {/* Pulsing ring */}
              <span className="absolute -inset-1 rounded-2xl border border-terracotta-500 animate-ping opacity-60 pointer-events-none" />
            </div>

            {/* Card 3: Manually */}
            <div className="bg-stone-900/50 hover:bg-stone-900 p-3 rounded-2xl border border-stone-900 text-center flex flex-col items-center gap-2 opacity-50 cursor-not-allowed">
              <div className="w-10 h-10 bg-stone-800 rounded-xl flex items-center justify-center text-stone-400">
                <Plus size={20} />
              </div>
              <span className="text-[10px] text-stone-400">Manually</span>
            </div>
          </div>

          <div className="mt-3 text-center">
            <p className="text-[10px] text-stone-400">
              အလယ်ရှိ <span className="text-terracotta-400 font-bold">"Clipboard"</span> ကို နှိပ်ပါ
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component 5: Final Connection Toggle Mockup (Step 5)
// -------------------------------------------------------------
export function Step5Mockup() {
  const [vpnState, setVpnState] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [pingDelay, setPingDelay] = useState<number | null>(null);

  const toggleConnection = () => {
    if (vpnState === 'disconnected') {
      setVpnState('connecting');
      setTimeout(() => {
        setVpnState('connected');
        setPingDelay(Math.floor(Math.random() * 25) + 35);
      }, 2000);
    } else if (vpnState === 'connected') {
      setVpnState('disconnected');
      setPingDelay(null);
    }
  };

  return (
    <div className="w-full bg-[#121318] text-white p-5 rounded-2xl border border-stone-800 shadow-2xl font-sans select-none max-w-sm mx-auto overflow-hidden flex flex-col justify-between min-h-[300px]">
      {/* Top bar info */}
      <div className="flex justify-between items-center text-xs pb-3 border-b border-stone-900">
        <span className="font-semibold text-stone-300">Vortex Premium VPN</span>
        <div className="flex items-center gap-2">
          {vpnState === 'connected' && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30"
            >
              Ping: {pingDelay}ms
            </motion.span>
          )}
          <span className={`w-2.5 h-2.5 rounded-full ${
            vpnState === 'connected' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' :
            vpnState === 'connecting' ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
          }`} />
        </div>
      </div>

      {/* Core Clickable Connection Ring */}
      <div className="flex flex-col items-center justify-center my-6 py-2 flex-grow">
        <div className="relative">
          {/* Animated glow background behind connection button */}
          <AnimatePresence>
            {vpnState === 'connected' && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="absolute inset-0 bg-terracotta-500/20 blur-2xl rounded-full"
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              />
            )}
            {vpnState === 'connecting' && (
              <motion.div 
                className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </AnimatePresence>

          <button
            onClick={toggleConnection}
            className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-500 relative z-10 cursor-pointer ${
              vpnState === 'connected' 
                ? 'bg-white text-stone-900 border-emerald-500 shadow-2xl scale-105' 
                : vpnState === 'connecting'
                ? 'bg-stone-900 text-amber-500 border-amber-500 animate-pulse'
                : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700'
            }`}
          >
            {/* The Hiddify customized "Hi" logo */}
            <div className={`transition-colors duration-500 ${vpnState === 'connected' ? 'text-terracotta-600' : 'text-stone-400'}`}>
              <svg viewBox="0 0 100 100" className="w-12 h-12">
                <g transform="translate(10, 15) scale(0.8)">
                  <rect x="5" y="45" width="14" height="25" rx="4" fill="currentColor"/>
                  <rect x="25" y="25" width="14" height="45" rx="4" fill="currentColor"/>
                  <rect x="45" y="10" width="14" height="60" rx="4" fill="currentColor"/>
                </g>
              </svg>
            </div>
          </button>
        </div>

        {/* Instructions below button */}
        <div className="mt-6 text-center">
          <p className={`text-sm font-semibold tracking-wide transition-colors duration-300 ${
            vpnState === 'connected' ? 'text-emerald-400' : 
            vpnState === 'connecting' ? 'text-amber-400' : 'text-stone-400'
          }`}>
            {vpnState === 'connected' ? 'CONNECTED (ချိတ်ဆက်ပြီးပါပြီ)' : 
             vpnState === 'connecting' ? 'CONNECTING...' : 'DISCONNECTED (မချိတ်ဆက်သေးပါ)'}
          </p>
          <p className="text-[10px] text-stone-500 mt-1">
            {vpnState === 'connected' ? 'VPN စတင်အသုံးပြုနိုင်ပါပြီ (ရပ်တန့်ရန် ခလုတ်ကို နှိပ်ပါ)' :
             vpnState === 'connecting' ? 'ဆာဗာသို့ ချိတ်ဆက်နေပါသည်...' : 'အလယ်အဝိုင်းကို နှိပ်၍ ချိတ်ဆက်ပါ'}
          </p>
        </div>
      </div>

      {/* Quick Server Status Mock */}
      <div className="bg-stone-950 p-2.5 rounded-xl border border-stone-900 text-center text-[10px] text-stone-400 flex items-center justify-between">
        <span>Active Profile:</span>
        <span className="font-semibold text-terracotta-400 flex items-center gap-1">
          <Sparkles size={10} /> Vortex Premium SG
        </span>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Core Utility: ImageWithFallback (Handles missing screenshot files)
// -------------------------------------------------------------
interface ImageWithFallbackProps {
  id: number;
  imageFilename: string;
  customKey?: string;
  onNavigateToStep?: (id: number) => void;
}

export function ImageWithFallback({ id, imageFilename, customKey, onNavigateToStep }: ImageWithFallbackProps) {
  const [srcIndex, setSrcIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const sources = [
    `/assets/${imageFilename}`,
    `/images/${imageFilename}`,
    `/${imageFilename}`,
    `/public/assets/${imageFilename}`,
    `/public/images/${imageFilename}`,
    `/public/${imageFilename}`,
  ];

  const handleImageError = () => {
    if (srcIndex < sources.length - 1) {
      setSrcIndex(srcIndex + 1);
    } else {
      setImageError(true);
    }
  };

  // We construct the default fallback renderer depending on the step ID
  const renderFallback = () => {
    switch (id) {
      case 1:
        return <Step1DownloadMockup />;
      case 2:
        return <Step2KeyMockup customKey={customKey} />;
      case 3:
        return <Step3Mockup onPlusClick={() => onNavigateToStep?.(4)} />;
      case 4:
        return <Step4Mockup onClipboardClick={() => onNavigateToStep?.(5)} />;
      case 5:
        return <Step5Mockup />;
      default:
        return (
          <div className="w-full aspect-video bg-stone-900 rounded-2xl flex items-center justify-center text-stone-500">
            <span>No Illustration Available</span>
          </div>
        );
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-2">
      {imageError ? (
        // Render the gorgeous SVG interactive mockup if loading fails
        <div className="w-full flex flex-col items-center">
          {renderFallback()}
          <span className="text-[10px] text-stone-500 mt-2 italic font-sans">
            Interactive falling-back demo UI
          </span>
        </div>
      ) : (
        // Attempt to load the real image with sequential fallback sources
        <div className="relative w-full flex flex-col items-center">
          <img
            src={sources[srcIndex]}
            alt={`Step ${id} - ${imageFilename}`}
            onError={handleImageError}
            className="w-full max-w-sm rounded-2xl shadow-xl border border-stone-200/80 object-contain hover:scale-[1.02] transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
          
          {/* Subtle label showing active source in dev/github mode */}
          <div className="absolute top-2 right-2 bg-stone-900/80 text-[8px] text-white/90 px-2 py-0.5 rounded backdrop-blur-sm">
            Active Src: {sources[srcIndex]}
          </div>
        </div>
      )}
    </div>
  );
}
