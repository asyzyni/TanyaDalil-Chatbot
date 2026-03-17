import { useState, useRef, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { Message } from './types';
import { MOCK_RESPONSE_SABAR, MOCK_RESPONSE_NIAT, MOCK_RESPONSE_GENERIC } from './data/mock';
import { Leaf, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const lower = text.toLowerCase();
      let response: Message = { ...MOCK_RESPONSE_GENERIC, id: Date.now().toString() };
      
      if (lower.includes('sabar')) {
        response = { ...MOCK_RESPONSE_SABAR, id: Date.now().toString() };
      } else if (lower.includes('niat')) {
        response = { ...MOCK_RESPONSE_NIAT, id: Date.now().toString() };
      }
      
      setMessages(prev => [...prev, response]);
    }, 1200);
  };

  const handleTopicSelect = (topic: string) => {
    setIsSidebarOpen(false);
    handleSend(`ayat tentang ${topic.toLowerCase()}`);
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] text-stone-800 font-sans overflow-hidden bg-islamic-pattern">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onTopicSelect={handleTopicSelect}
      />
      
      <div className="flex-1 flex flex-col min-w-0 bg-[#FDFBF7]/80">
        <Header onMenuClick={() => setIsSidebarOpen(true)} isSidebarOpen={isSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto relative scroll-smooth">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-full px-4 py-12 text-center max-w-2xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-16 h-16 rounded-3xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-6 shadow-sm ring-4 ring-emerald-50/50"
              >
                <Leaf size={32} />
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-2xl font-bold text-stone-800 mb-4"
              >
                Tanyakan apa saja tentang Al-Qur'an dan Hadits
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-stone-500 mb-10 max-w-md text-base leading-relaxed"
              >
                Temukan makna, tafsir, dan pedoman hidup dari sumber terpercaya dengan pendekatan pencarian semantik (makna).
              </motion.p>
              
              <div className="w-full space-y-3">
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    "ayat tentang sabar", 
                    "hadits tentang niat",
                    "doa agar dimudahkan urusan",
                    "hukum menuntut ilmu"
                  ].map((example, i) => (
                    <motion.button
                      key={example}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + (i * 0.1) }}
                      onClick={() => handleSend(example)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-200/80 bg-white hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-800 text-stone-600 text-sm font-medium transition-all shadow-sm"
                    >
                      <Search size={14} className="opacity-60" />
                      {example}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="pb-8">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && (
                <div className="py-6 px-4 md:px-8 flex gap-4 md:gap-6 mx-auto w-full max-w-4xl bg-white/80 border-y border-[#EBE6DD]/60 shadow-[0_4px_30px_-15px_rgba(0,0,0,0.05)]">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-700 text-emerald-50 ring-4 ring-emerald-50 shadow-sm">
                      <Sparkles size={18} className="fill-emerald-100/30" />
                    </div>
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 pt-3 h-8">
                    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1.5 h-1.5 bg-emerald-700 rounded-full" />
                    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-emerald-700 rounded-full" />
                    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-emerald-700 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </main>
        
        <div className="pt-2 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7] to-transparent shrink-0">
          <ChatInput onSend={handleSend} isLoading={isTyping} />
        </div>
      </div>
    </div>
  );
}
