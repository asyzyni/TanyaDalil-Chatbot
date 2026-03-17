import { SendHorizontal, Mic, Search } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-6 pt-2 relative z-10">
      <form 
        onSubmit={handleSubmit}
        className="relative flex items-end bg-white border border-stone-200 shadow-lg shadow-emerald-900/5 rounded-2xl overflow-hidden group focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-50 transition-all duration-300"
      >
        <div className="p-3 text-emerald-700/60 hidden sm:block">
          <Search size={22} className="group-focus-within:text-emerald-600 transition-colors" />
        </div>
        
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Cari ayat atau hadits berdasarkan makna..."
          className="w-full max-h-48 min-h-[56px] py-4 px-4 sm:pl-2 bg-transparent text-stone-800 placeholder:text-stone-400 focus:outline-none resize-none overflow-y-auto font-sans leading-relaxed"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        <div className="flex items-center gap-2 pr-3 py-2">
          <button 
            type="button" 
            className="p-2.5 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors hidden sm:block"
          >
            <Mic size={20} />
          </button>
          
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-200 disabled:text-stone-400 text-white rounded-xl shadow-md disabled:shadow-none transition-all duration-200 flex items-center justify-center group/btn active:scale-95"
          >
            <SendHorizontal 
              size={18} 
              className={input.trim() ? "translate-x-0.5 group-hover/btn:translate-x-1 transition-transform" : ""} 
            />
          </button>
        </div>
      </form>
      <div className="text-center mt-3 flex justify-center text-xs text-stone-400 font-medium tracking-wide">
        Didukung oleh AI. Selalu verifikasi tafsir dan derajat hadits.
      </div>
    </div>
  );
}
