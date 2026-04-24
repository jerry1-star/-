import React from 'react';
import { Search, Bell, HelpCircle, User } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 w-full border-b border-outline-variant bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-30 transition-all duration-300">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold text-on-surface">{title}</h1>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          <input 
            type="text" 
            placeholder="搜索课程、资源..." 
            className="pl-10 pr-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest focus:outline-none focus:border-primary text-sm w-72 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
        </button>
        <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 pl-4 border-l border-outline-variant">
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary overflow-hidden border border-outline-variant">
             <User className="w-5 h-5" />
          </div>
          <span className="text-sm font-semibold text-on-surface">张教授</span>
        </div>
      </div>
    </header>
  );
}
