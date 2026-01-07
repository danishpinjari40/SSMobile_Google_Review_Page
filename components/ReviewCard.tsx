import React, { useState } from 'react';
import { Copy, ExternalLink, Share2, Star, Check } from 'lucide-react';
import { GOOGLE_REVIEW_URL, APP_TITLE, APP_SUBTITLE } from '../constants';
import { QRCodeDisplay } from './QRCodeDisplay';
import { Button } from './Button';
import { GoogleLogo } from './Logos';

export const ReviewCard: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GOOGLE_REVIEW_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOpenLink = () => {
    window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Review us on Google',
          text: 'We would love to hear your feedback!',
          url: GOOGLE_REVIEW_URL,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="w-full max-w-[340px] md:max-w-md relative group animate-in fade-in zoom-in duration-500">
       {/* Glassy Card Container */}
       <div className="relative z-10 w-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] border border-white/40 dark:border-slate-700/50 overflow-hidden transition-all duration-300 hover:shadow-[0_15px_40px_0_rgba(31,38,135,0.1)] dark:hover:shadow-[0_15px_40px_0_rgba(0,0,0,0.6)]">
        
        {/* Top Gradient Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853]"></div>
        
        {/* Compact padding for mobile */}
        <div className="px-5 py-6 md:p-8 flex flex-col items-center text-center">
          
          {/* Header Section with Google Logo */}
          <div className="flex items-center gap-2 mb-3 px-3 py-1 bg-white/60 dark:bg-slate-800/60 rounded-full border border-white/50 dark:border-slate-700 shadow-sm backdrop-blur-sm">
             <GoogleLogo className="w-3.5 h-3.5 md:w-4 md:h-4" />
             <span className="text-[10px] md:text-xs font-semibold text-slate-600 dark:text-slate-300 tracking-wide uppercase">Google Reviews</span>
          </div>

          <h1 className="text-xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1.5 md:mb-2 tracking-tight">{APP_TITLE}</h1>
          <p className="text-slate-500 dark:text-slate-300 mb-4 md:mb-6 leading-relaxed max-w-xs mx-auto text-[11px] md:text-sm">
            {APP_SUBTITLE}
          </p>

           {/* Star Rating Visual */}
          <div className="flex gap-1 mb-4 md:mb-6 p-1.5 md:p-2 bg-white/50 dark:bg-black/20 rounded-xl border border-white/30 dark:border-white/5 backdrop-blur-sm">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-google-yellow fill-current drop-shadow-sm transition-transform hover:scale-110" style={{ transitionDelay: `${i * 50}ms` }} />
            ))}
          </div>

          {/* QR Code Container - Responsive Sizing - INCREASED SIZE */}
          <div className="mb-5 md:mb-6 relative w-full flex justify-center">
             <div className="w-56 md:w-72 aspect-square">
               <QRCodeDisplay url={GOOGLE_REVIEW_URL} />
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col w-full gap-2 md:gap-2.5">
            <Button onClick={handleOpenLink} variant="primary" className="w-full shadow-lg shadow-blue-500/20 py-2.5 md:py-3" icon={<ExternalLink size={16} />}>
              Open Review Link
            </Button>
            
            <div className="grid grid-cols-2 gap-2 md:gap-2.5">
              <Button onClick={handleCopy} variant="secondary" className="w-full py-2.5 md:py-3" icon={copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}>
                {copied ? 'Copied' : 'Copy'}
              </Button>
              <Button onClick={handleShare} variant="secondary" className="w-full py-2.5 md:py-3" icon={<Share2 size={16} />}>
                Share
              </Button>
            </div>
          </div>
        </div>
        
        {/* Footer Info within Card */}
        <div className="bg-slate-50/50 dark:bg-slate-800/30 px-6 py-2.5 md:py-3 text-center border-t border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm">
          <p className="text-[10px] md:text-xs text-slate-400 dark:text-slate-500">
            Thank you for supporting <strong>SS Mobile</strong>.
          </p>
        </div>
      </div>
      
      {/* Background Glow Effect behind card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] bg-gradient-to-b from-blue-100/50 to-purple-100/50 dark:from-blue-900/20 dark:to-purple-900/20 blur-3xl -z-10 rounded-full opacity-70"></div>
    </div>
  );
};