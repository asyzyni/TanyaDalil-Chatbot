import { Message } from '../types';
import { User, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { SourceCard } from './SourceCard';
import { motion } from 'motion/react';

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={clsx(
        "py-6 px-4 md:px-8 flex gap-4 md:gap-6 mx-auto w-full max-w-4xl",
        isUser ? "bg-transparent" : "bg-white/80 border-y border-[#EBE6DD]/60 shadow-[0_4px_30px_-15px_rgba(0,0,0,0.05)]"
      )}
    >
      <div className="flex-shrink-0 mt-1">
        <div 
          className={clsx(
            "w-9 h-9 rounded-xl flex items-center justify-center shadow-sm",
            isUser 
              ? "bg-stone-200 text-stone-600"
              : "bg-emerald-700 text-emerald-50 ring-4 ring-emerald-50"
          )}
        >
          {isUser ? <User size={18} /> : <Sparkles size={18} className="fill-emerald-100/30" />}
        </div>
      </div>
      
      <div className="flex-1 min-w-0 pt-1 text-[15px] leading-relaxed text-stone-800">
        <div className="font-sans whitespace-pre-wrap">
          {message.content}
        </div>

        {message.references?.map((ref, idx) => (
          <SourceCard key={idx} source={ref} />
        ))}
      </div>
    </motion.div>
  );
}
