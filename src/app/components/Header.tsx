import { Menu, Search, Leaf } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

export function Header({ onMenuClick, isSidebarOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-[#EBE6DD] px-4 md:px-8 py-3.5 flex items-center justify-between shadow-sm shadow-[#EBE6DD]/20">
      <div className="flex items-center gap-4">
        {!isSidebarOpen && (
          <button 
            onClick={onMenuClick}
            className="p-2 -ml-2 text-stone-500 hover:text-stone-800 hover:bg-stone-100/50 rounded-xl transition-colors"
          >
            <Menu size={22} />
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/20">
            <Leaf size={16} />
          </div>
          <h1 className="font-semibold text-lg text-stone-800 hidden sm:block">
            TanyaDalil
          </h1>
        </div>
      </div>

      <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
        <a href="#" className="text-stone-800 hover:text-emerald-700 transition-colors">Home</a>
        <a href="#" className="text-stone-500 hover:text-emerald-700 transition-colors">Explore</a>
        <a href="#" className="text-stone-500 hover:text-emerald-700 transition-colors">About</a>
      </nav>

      <div className="flex items-center gap-3 sm:hidden">
        <button className="p-2 text-stone-500 hover:text-stone-800 bg-stone-100 rounded-full">
          <Search size={18} />
        </button>
      </div>
    </header>
  );
}
