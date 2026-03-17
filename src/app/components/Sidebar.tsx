import { BookOpen, Book, MessageSquare, TrendingUp, X } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onTopicSelect: (topic: string) => void;
}

export function Sidebar({ isOpen, onClose, onTopicSelect }: SidebarProps) {
  const popularTopics = [
    'Sabar',
    'Rezeki',
    'Ujian',
    'Ikhlas',
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/40 z-20 md:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={clsx(
          "fixed md:static inset-y-0 left-0 z-30 w-72 bg-[#FCFAF6] border-r border-[#EBE6DD] transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full hidden"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#EBE6DD]">
          <span className="font-semibold text-emerald-800 md:hidden">Menu</span>
          <div className="hidden md:block"></div>
          <button onClick={onClose} className="p-2 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
          
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-emerald-800 bg-emerald-50/80 border border-emerald-100/50">
              <MessageSquare size={18} />
              Chat Baru
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-stone-600 hover:bg-stone-100 transition-colors">
              <BookOpen size={18} />
              Quran Search
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl text-stone-600 hover:bg-stone-100 transition-colors">
              <Book size={18} />
              Hadith Search
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-[#EBE6DD]">
          <div className="px-3 py-3 rounded-xl bg-stone-100/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
              DI
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-stone-800 truncate">Deen Insight</p>
              <p className="text-xs text-stone-500 truncate">Pencarian Makna</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
