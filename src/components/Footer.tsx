import React from 'react';
import { ArrowUp, Download, Monitor, Smartphone } from 'lucide-react';

interface FooterProps {
  onScrollToTop?: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const appDownloads = [
    {
      platform: 'Android (Google Play)',
      url: 'https://play.google.com/store/apps/details?id=app.hiddify.com',
      icon: <Smartphone className="w-4 h-4" />,
    },
    {
      platform: 'Android (Direct APK)',
      url: 'https://github.com/hiddify/hiddify-next/releases/latest/download/Hiddify-Android-Universal.apk',
      icon: <Download className="w-4 h-4" />,
    },
    {
      platform: 'iPhone / iPad (App Store)',
      url: 'https://apps.apple.com/us/app/hiddify/id624773177',
      icon: <Smartphone className="w-4 h-4" />,
    },
    {
      platform: 'Windows PC (Direct Setup)',
      url: 'https://github.com/hiddify/hiddify-next/releases/latest/download/Hiddify-Windows-Setup-x64.exe',
      icon: <Monitor className="w-4 h-4" />,
    },
    {
      platform: 'macOS (Apple Silicon)',
      url: 'https://github.com/hiddify/hiddify-next/releases/latest/download/Hiddify-macOS-Installer-Silicon.dmg',
      icon: <Monitor className="w-4 h-4" />,
    },
  ];

  return (
    <footer className="w-full bg-slate-950 text-white pt-12 pb-8 border-t border-slate-900 relative overflow-hidden font-sans mt-16">
      {/* Subtle glowing terracotta blob in background */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-terracotta-800/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Quick Hiddify Download Center */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
            <Download size={18} className="text-terracotta-400" />
            <h3 className="font-display font-bold text-sm uppercase text-slate-300 tracking-wider">
              Hiddify App Multi-Platform Download Links (အခြားဗားရှင်းများ)
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {appDownloads.map((app, index) => (
              <a
                key={index}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900/40 hover:bg-slate-900 border border-slate-900 p-3 rounded-xl flex items-center justify-between text-xs text-slate-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-slate-950 text-slate-500 group-hover:text-terracotta-400 transition-colors">
                    {app.icon}
                  </span>
                  <span>{app.platform}</span>
                </div>
                <Download size={12} className="text-slate-600 group-hover:text-slate-300 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Base Info & Scroll To Top */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 max-w-4xl mx-auto">
          <div className="flex items-center gap-1.5 font-sans">
            <span>© {new Date().getFullYear()}</span>
            <span className="font-semibold text-slate-400">Vortex Digital Myanmar</span>
            <span>•</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onScrollToTop}
              className="flex items-center gap-1.5 text-slate-500 hover:text-terracotta-400 transition-colors cursor-pointer"
            >
              <span>Scroll to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
