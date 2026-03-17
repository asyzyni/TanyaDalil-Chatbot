import { Reference } from '../types';
import { Book, Check, Copy, Share2, Info } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { motion } from 'motion/react';

export function SourceCard({ source }: { source: Reference }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${source.arabic}\n\n${source.translation}\n\n- ${source.title} (${source.metadata})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-5 mb-2 bg-[#FDFAF3] border border-amber-200/60 shadow-sm rounded-xl overflow-hidden relative group"
    >
      <div className="absolute top-0 left-0 w-[4px] h-full bg-amber-500/80"></div>
      
      <div className="p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-100/50 flex items-center justify-center text-amber-700">
              <Book size={16} className="text-amber-700" />
            </div>
            <span className="font-semibold text-stone-800 text-[15px]">
              {source.title}
            </span>
          </div>
          {source.metadata && (
            <span className="text-amber-800/80 bg-amber-100/40 border border-amber-200/50 px-2.5 py-1 rounded-md text-xs font-medium tracking-wide">
              {source.metadata}
            </span>
          )}
        </div>
        
        <div 
          className="font-arabic text-[1.8rem] leading-[2.6] text-stone-900 mb-6 mt-2 tracking-wide" 
          dir="rtl"
        >
          {source.arabic}
        </div>
        
        <p className="text-stone-700 leading-relaxed text-[15px] font-medium border-l-[3px] border-amber-200 pl-4 py-1">
          "{source.translation}"
        </p>
      </div>

      <div className="bg-[#FAF7F0] px-5 py-3.5 border-t border-amber-200/40 flex flex-wrap gap-2 md:gap-3">
        <button className="flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg text-amber-800 bg-amber-100/50 hover:bg-amber-100 transition-colors">
          <Info size={16} />
          <span>Lihat Tafsir</span>
        </button>
        
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 transition-colors"
        >
          {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
          <span className={clsx(copied && "text-emerald-600")}>
            {copied ? 'Tersalin' : 'Salin'}
          </span>
        </button>

        <button className="flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 transition-colors">
          <Share2 size={16} />
          <span>Bagikan</span>
        </button>
      </div>
    </motion.div>
  );
}
