import React, { useState } from 'react';
import { Search, Filter, BookOpen, Clock, Users, ChevronRight, Globe, Star } from 'lucide-react';
import { MOCK_TEXTBOOKS } from '../constants';
import { cn } from '../lib/utils';
import { useNavigate, useLocation } from 'react-router-dom';

export default function TextbookLibrary() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const categories = ['全部', '核心专业课', '通识教育', '实践实训', '创新创业', '学术前沿'];
  
  const location = useLocation();
  const isTeacherPath = location.pathname.startsWith('/teacher');

  const publishedBooks = MOCK_TEXTBOOKS.filter(book => book.status === 'published');
  
  const filteredBooks = publishedBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleBookClick = (bookId: string) => {
    const basePath = isTeacherPath ? '/teacher' : '/student';
    navigate(`${basePath}/textbook/${bookId}`);
  };

  return (
    <div className="space-y-12 pb-20">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-white border border-outline-variant rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-sm overflow-hidden">
           <div className="flex-1 space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                <Globe className="w-3 h-3" /> 全校数字化资产中心
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-on-surface tracking-tight leading-[1.1]">
                探索<span className="text-primary italic">精品</span><br/>数字教材资源
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed font-medium">
                BoTrix 统一资源中心收录了全校各二级学院、教研室发布的标准化、互动式数字教材，配套 AI 助教支持。
              </p>
              <div className="relative max-w-md pt-4">
                <Search className="absolute left-5 top-[60%] -translate-y-1/2 w-5 h-5 text-outline" />
                <input 
                  type="text" 
                  placeholder="搜索校内教材库..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-4 py-5 rounded-2xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-inner"
                />
              </div>
           </div>
           <div className="flex-1 hidden lg:flex justify-center relative">
              <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse" />
              <div className="relative w-64 h-80 bg-white rounded-3xl border-4 border-white shadow-2xl overflow-hidden -rotate-6 hover:rotate-0 transition-transform duration-500">
                 <img src={MOCK_TEXTBOOKS[0].cover} className="w-full h-full object-cover" alt="Featured" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                    <span className="text-white font-bold text-sm">本周热门推荐</span>
                 </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-48 h-64 bg-white rounded-2xl border-4 border-white shadow-2xl overflow-hidden rotate-12 hover:rotate-6 transition-transform duration-500">
                 <img src={MOCK_TEXTBOOKS[1].cover} className="w-full h-full object-cover" alt="Featured 2" />
              </div>
           </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-outline-variant pb-6">
           <h2 className="text-2xl font-black flex items-center gap-3">
             <BookOpen className="w-6 h-6 text-primary" /> 教材资源库
           </h2>
           <div className="flex items-center gap-2">
             {categories.map(cat => (
               <button 
                 key={cat} 
                 onClick={() => setActiveCategory(cat)}
                 className={cn(
                   "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                   activeCategory === cat ? "bg-on-surface text-white" : "text-outline hover:text-on-surface hover:bg-surface-container"
                 )}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredBooks.map(book => (
            <div 
              key={book.id}
              onClick={() => handleBookClick(book.id)}
              className="bg-white border border-outline-variant rounded-[1.5rem] overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,87,194,0.1)] transition-all duration-500 cursor-pointer flex flex-col h-full border-b-4 border-b-primary/10 hover:border-b-primary"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-surface-container">
                <img src={book.cover} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt="cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent flex items-end p-6">
                   <h3 className="text-white text-xl font-bold leading-tight line-clamp-2">《{book.title}》</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                 <div className="flex items-center gap-3 text-[10px] font-black text-outline uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-primary" /> {book.studentsCount}</span>
                    <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-secondary" /> 4.9</span>
                 </div>
                 <p className="text-xs text-on-surface-variant leading-relaxed mb-6 line-clamp-3">
                   {book.description}
                 </p>
                 <div className="mt-auto flex items-center justify-between">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-6 h-6 rounded-full bg-surface-container-highest border-2 border-white flex items-center justify-center overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-full h-full object-cover" />
                         </div>
                       ))}
                       <div className="w-6 h-6 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-primary text-[8px] font-black">+4</div>
                    </div>
                    <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:translate-x-1 transition-transform flex items-center gap-1">开始学习 <ChevronRight className="w-3 h-3" /></button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
