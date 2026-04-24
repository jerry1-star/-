import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Bell, 
  User, 
  BookOpen, 
  Package, 
  ClipboardList, 
  Wrench, 
  MessageSquare, 
  FileText, 
  StickyNote, 
  BarChart3,
  ChevronRight,
  Type,
  Bookmark,
  Plus,
  ArrowLeft,
  ArrowRight,
  Search,
  Send,
  Sparkles,
  Lock,
  ChevronDown,
  Users,
  PlayCircle,
  FileQuestion,
  Edit3,
  X,
  Check,
  Download,
  Maximize2,
  Monitor,
  ThumbsUp
} from 'lucide-react';
import { MOCK_CHAPTERS, MOCK_TEXTBOOKS } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function StudentReader() {
  const { textbookId } = useParams();
  const navigate = useNavigate();
  const textbook = MOCK_TEXTBOOKS.find(t => t.id === textbookId) || MOCK_TEXTBOOKS[0];
  
  const [activeTab, setActiveTab] = useState('study');
  const [selectedChapter, setSelectedChapter] = useState('abstract');
  const [viewDetail, setViewDetail] = useState<{ type: string; data: any } | null>(null);
  const [isExamining, setIsExamining] = useState(false);
  const [showBookSwitcher, setShowBookSwitcher] = useState(false);
  const [showGlobalBookSwitcher, setShowGlobalBookSwitcher] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 33;

  const handleBookSwitch = (id: string) => {
    navigate(`/student/reader/${id}`);
    setShowBookSwitcher(false);
    setShowGlobalBookSwitcher(false);
  };

  const handleChapterSelect = (id: string) => {
    setSelectedChapter(id);
    setActiveTab('study');
  };
  
  const tabs = [
    { id: 'study', label: '学习', icon: BookOpen },
    { id: 'resources', label: '资源', icon: Package },
    { id: 'homework', label: '作业', icon: ClipboardList },
    { id: 'training', label: '实训', icon: Wrench },
    { id: 'discussion', label: '讨论', icon: MessageSquare },
    { id: 'exam', label: '考试', icon: FileText },
    { id: 'notes', label: '笔记', icon: StickyNote },
    { id: 'data', label: '数据', icon: BarChart3 },
  ];

  const catalog = [
    { title: '内容摘要', id: 'abstract' },
    { title: '前言', id: 'preface' },
    { 
      title: '项目一 直播销售认知', 
      id: 'p1',
      children: [
        { title: '任务一 直播销售概述', id: 't1' },
        { title: '任务二 直播销售岗位职责及要求', id: 't2' },
        { title: '任务三 直播销售相关法律及平台规定', id: 't3' },
      ]
    },
    { title: '项目二 直播市场调研与定位', id: 'p2', locked: true },
    { title: '项目三 直播平台选择与基础设置', id: 'p3', locked: true },
    { title: '项目四 直播选品与规划', id: 'p4', locked: true },
  ];

  return (
    <div className="h-screen bg-[#F8FBFF] flex flex-col overflow-hidden">
      {/* Top Header */}
      <header className="h-16 px-6 bg-white border-b border-outline-variant flex items-center justify-between z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-surface-container rounded-full transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-outline-variant" />
          <div className="relative group">
            <button 
              onClick={() => setShowGlobalBookSwitcher(true)}
              className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity"
            >
              <div>
                <h1 className="font-black text-sm flex items-center gap-2">
                  《{textbook.title}》
                  <ChevronDown className="w-3.5 h-3.5" />
                </h1>
                <p className="text-[10px] text-outline font-black uppercase tracking-widest">
                  当前：{catalog.find(c => c.id === selectedChapter)?.title || '章节内容'}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center px-4 py-2 relative transition-all group",
                activeTab === tab.id ? "text-primary" : "text-outline hover:text-on-surface"
              )}
            >
              <tab.icon className={cn("w-5 h-5 mb-0.5 transition-transform group-hover:scale-110", activeTab === tab.id ? "fill-primary/10" : "")} />
              <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeReaderTab"
                  className="absolute -bottom-[1px] left-4 right-4 h-1 bg-primary rounded-t-full shadow-[0_-2px_10px_rgba(0,87,194,0.3)]"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-95">
             <Sparkles className="w-4 h-4" /> AI 助手
          </button>
          <div className="w-8 h-8 rounded-full border border-outline-variant overflow-hidden">
            <img src="https://i.pravatar.cc/100?img=11" alt="avatar" />
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Catalog */}
        <aside className="w-72 bg-white border-r border-outline-variant flex flex-col shrink-0 overflow-y-auto">
          <div className="p-8 border-b border-outline-variant/30 text-center">
             <div className="w-24 h-32 mx-auto bg-surface-container rounded-lg shadow-lg border-2 border-white overflow-hidden mb-4">
                <img src={textbook.cover} className="w-full h-full object-cover" alt="book cover" />
             </div>
             <h3 className="font-black text-on-surface line-clamp-2 italic text-sm leading-tight leading-tighter tracking-tight tracking-tighter">
                {textbook.title}
             </h3>
          </div>

          <div className="flex-1 py-6 px-4">
            <h4 className="flex items-center gap-2 text-xs font-black text-outline mb-4 px-4 uppercase tracking-[0.2em]">
              目录索引
            </h4>
            <div className="space-y-1">
               {catalog.map(item => (
                 <div key={item.id}>
                    <button 
                      onClick={() => !item.locked && handleChapterSelect(item.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all",
                        selectedChapter === item.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-on-surface-variant hover:bg-surface-container"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {item.locked && <Lock className="w-3 h-3" />}
                        <span>{item.title}</span>
                      </div>
                      {item.children && <ChevronDown className={cn("w-3.5 h-3.5 opacity-50 transition-transform", selectedChapter === item.id ? "rotate-180" : "")} />}
                    </button>
                    {(item.children && (item.id === selectedChapter || item.children.some(c => c.id === selectedChapter))) && (
                      <div className="ml-4 mt-1 border-l-2 border-primary/10 pl-2 space-y-1 py-2">
                         {item.children.map(child => (
                           <button 
                             key={child.id} 
                             onClick={() => handleChapterSelect(child.id)}
                             className={cn(
                               "w-full text-left px-4 py-2.5 rounded-lg text-[11px] font-bold transition-all",
                               selectedChapter === child.id ? "bg-primary/5 text-primary" : "text-outline hover:text-on-surface hover:bg-surface-container"
                             )}
                           >
                             {child.title}
                           </button>
                         ))}
                      </div>
                    )}
                 </div>
               ))}
            </div>
          </div>
        </aside>

        {/* Center Content */}
        <main className="flex-1 overflow-y-auto flex flex-col items-center p-12 custom-scrollbar bg-[#F0F7FF] relative">
           <AnimatePresence mode="wait">
             {showGlobalBookSwitcher && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-12"
                >
                   <motion.div 
                     initial={{ scale: 0.9, y: 20 }}
                     animate={{ scale: 1, y: 0 }}
                     exit={{ scale: 0.9, y: 20 }}
                     className="w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col max-h-[80vh]"
                   >
                      <button 
                        onClick={() => setShowGlobalBookSwitcher(false)}
                        className="absolute top-8 right-8 p-3 hover:bg-surface-container rounded-full z-10 transition-all active:scale-95"
                      >
                        <X className="w-8 h-8" />
                      </button>
                      <div className="p-8 border-b border-outline-variant/30 bg-surface-container-lowest shrink-0">
                         <h3 className="font-black text-2xl tracking-tight">切换数字教材</h3>
                         <p className="text-sm font-black text-outline uppercase tracking-widest mt-1">Select from your published textbooks</p>
                      </div>
                      <div className="flex-1 overflow-y-auto p-8 bg-[#F8FBFF] custom-scrollbar">
                         <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {MOCK_TEXTBOOKS.map(book => (
                              <button 
                                key={book.id}
                                onClick={() => handleBookSwitch(book.id)}
                                className={cn(
                                  "group relative perspective-1000",
                                  book.id === textbook.id ? "pointer-events-none" : ""
                                )}
                              >
                                <div className={cn(
                                  "relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl transition-all duration-500 transform-gpu group-hover:rotate-y-12 group-hover:scale-105",
                                  book.id === textbook.id ? "ring-8 ring-primary/20 scale-105" : "hover:shadow-2xl hover:shadow-primary/20"
                                )}>
                                   <img src={book.cover} className="w-full h-full object-cover" alt={book.title} />
                                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                   <div className="absolute bottom-4 left-4 right-4 text-white text-left">
                                      <h4 className="font-black text-sm line-clamp-2 leading-tight">{book.title}</h4>
                                      <div className="mt-2 flex items-center gap-2">
                                         <span className="text-[8px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-md">
                                            {book.tags[0]}
                                         </span>
                                      </div>
                                   </div>
                                   {book.id === textbook.id && (
                                     <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center justify-center">
                                        <div className="bg-white text-primary px-4 py-2 rounded-full font-black text-xs shadow-xl scale-110">当前阅读中</div>
                                     </div>
                                   )}
                                </div>
                              </button>
                            ))}
                         </div>
                      </div>
                   </motion.div>
                </motion.div>
             )}

             {viewDetail && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-12 overflow-hidden"
                >
                   {/* Detail Content based on viewDetail.type */}
                   {viewDetail.type === 'homework' && (
                     <motion.div 
                       initial={{ scale: 0.9, y: 20 }}
                       animate={{ scale: 1, y: 0 }}
                       className="w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col"
                     >
                        <button 
                          onClick={() => setViewDetail(null)}
                          className="absolute top-8 right-8 p-3 hover:bg-surface-container rounded-full z-10 transition-all active:scale-95"
                        >
                          <X className="w-8 h-8" />
                        </button>
                        <div className="p-8 border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-lowest">
                           <h3 className="font-black text-2xl tracking-tight">{viewDetail.data.title}</h3>
                        </div>
                        <div className="flex-1 overflow-y-auto p-16 bg-[#F8FBFF]">
                           <div className="max-w-3xl mx-auto space-y-12 bg-white p-16 rounded-[4rem] shadow-sm border border-outline-variant/20 relative">
                              <img src="https://img.icons8.com/clouds/300/education.png" className="absolute -top-16 -right-16 w-64 h-64 opacity-40 pointer-events-none" alt="" />
                              
                              <div className="space-y-10 relative">
                                 <div className="flex items-start gap-6">
                                   <span className="bg-emerald-50 text-emerald-600 text-xs font-black px-4 py-1.5 rounded-full border border-emerald-100 shadow-sm shrink-0">单选题</span>
                                   <p className="text-on-surface-variant text-xl font-bold leading-relaxed">
                                      1、 ( ) 是指由商家自身或企业内部雇员担任主播，直接在直播平台进行产品销售和推广的模式。
                                   </p>
                                 </div>

                                 <div className="space-y-4">
                                    {[
                                      { label: 'A', text: '商家自播', checked: true },
                                      { label: 'B', text: '达人自播' },
                                      { label: 'C', text: '专家自播' },
                                      { label: 'D', text: '机构直播' },
                                    ].map((opt, i) => (
                                      <div 
                                        key={i} 
                                        className={cn(
                                          "flex items-center gap-6 p-6 rounded-[2rem] border-2 transition-all cursor-pointer group shadow-sm",
                                          opt.checked ? "bg-blue-50 border-primary text-primary" : "bg-white border-outline-variant hover:border-outline hover:bg-surface-container"
                                        )}
                                      >
                                         <div className={cn(
                                           "w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-black shrink-0 transition-all",
                                           opt.checked ? "bg-primary border-primary text-white scale-110 shadow-lg shadow-primary/20" : "border-outline text-outline group-hover:border-primary group-hover:text-primary"
                                         )}>
                                            {opt.checked ? <Check className="w-5 h-5" /> : opt.label}
                                         </div>
                                         <span className="font-bold text-lg">{opt.text}</span>
                                      </div>
                                    ))}
                                 </div>

                                 <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100 flex items-center justify-between shadow-inner">
                                    <div className="flex items-center gap-12">
                                       <div className="space-x-4">
                                          <span className="text-sm font-black text-outline uppercase tracking-widest">参考答案：</span>
                                          <span className="text-2xl font-black text-on-surface">A</span>
                                       </div>
                                       <div className="h-8 w-px bg-blue-200" />
                                       <div className="space-x-4">
                                          <span className="text-sm font-black text-outline uppercase tracking-widest">你的作答：</span>
                                          <span className="text-2xl font-black text-primary">A</span>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </motion.div>
                   )}

                   {viewDetail.type === 'resource' && (
                     <motion.div 
                       initial={{ scale: 0.9, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       className="w-full max-w-7xl bg-white rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col h-[90vh]"
                     >
                        <div className="p-8 border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-lowest shrink-0">
                           <h3 className="font-black text-2xl tracking-tight">{viewDetail.data.title}</h3>
                           <button 
                             onClick={() => setViewDetail(null)}
                             className="p-3 hover:bg-surface-container rounded-full transition-all active:scale-95"
                           >
                             <X className="w-8 h-8" />
                           </button>
                        </div>
                        <div className="flex-1 flex overflow-hidden">
                           <div className="w-72 border-r border-outline-variant/30 overflow-y-auto bg-surface-container-lowest p-6 space-y-6 custom-scrollbar">
                              {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className={cn(
                                  "aspect-video rounded-xl border-2 overflow-hidden cursor-pointer transition-all shadow-sm group",
                                  i === 4 ? "border-primary ring-4 ring-primary/10" : "border-outline-variant hover:border-outline"
                                )}>
                                   <div className="px-3 py-1.5 bg-surface-container flex items-center justify-between border-b border-outline-variant/30">
                                      <span className="text-[10px] font-black text-outline">{i}</span>
                                      {i === 4 && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                                   </div>
                                   <div className="relative overflow-hidden group">
                                      <img src={`https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80&sig=${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                   </div>
                                </div>
                              ))}
                           </div>
                           <div className="flex-1 bg-surface-container relative p-12 flex items-center justify-center">
                              <div className="w-full h-full max-w-5xl bg-white shadow-2xl rounded-2xl relative overflow-hidden flex flex-col border border-outline-variant/20">
                                 {/* Slide Area */}
                                 <div className="flex-1 flex flex-col">
                                    <div className="h-24 bg-[#6366F1] p-8 flex items-center justify-between text-white shadow-lg relative z-10">
                                       <div className="flex items-center gap-4">
                                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shadow-inner">
                                             <PlayCircle className="w-8 h-8" />
                                          </div>
                                          <h4 className="font-black text-2xl tracking-tight">一、认识直播销售</h4>
                                       </div>
                                       <div className="bg-white/10 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase">Slide 04</div>
                                    </div>
                                    <div className="flex-1 px-16 py-12 flex items-center gap-16 overflow-hidden">
                                       <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-700">
                                          <p className="text-on-surface leading-loose text-xl font-bold">
                                             直播销售是一种通过互联网等信息网络，使用直播技术进行产品销售和推广的方式。直播销售是由主播主导、观众参与，并由于其他直播团队人员协作配合的一种活动。与传统销售方式相比，直播销售具有以下优势：
                                          </p>
                                          <ul className="space-y-4 text-on-surface-variant font-semibold list-disc pl-6 opacity-70">
                                             <li>即时互动性强，提升用户参与感</li>
                                             <li>信任度高，主播导购背书</li>
                                             <li>缩短决策链路，转化更加直接</li>
                                          </ul>
                                       </div>
                                       <div className="w-96 h-96 bg-white rounded-3xl shadow-[inset_0_2px_20px_rgba(0,0,0,0.05)] p-8 flex items-center justify-center shrink-0 border border-outline-variant/10 group">
                                          <img src="https://img.icons8.com/clouds/500/online-shop-shopping-bag.png" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" alt="" />
                                       </div>
                                    </div>
                                 </div>
                                 
                                 {/* Slide Footer */}
                                 <div className="bg-surface-container-lowest p-6 flex items-center justify-between border-t border-outline-variant/30">
                                    <div className="flex items-center gap-2">
                                       <button className="p-3 hover:bg-surface-container rounded-xl transition-all"><ChevronLeft className="w-6 h-6" /></button>
                                       <div className="px-6 py-2 bg-surface-container rounded-xl font-black text-sm">4 / 25</div>
                                       <button className="p-3 hover:bg-surface-container rounded-xl transition-all"><ChevronRight className="w-6 h-6" /></button>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 bg-surface-container rounded-2xl p-1 shadow-sm border border-outline-variant/20">
                                       <button className="p-3 hover:bg-white hover:shadow-sm rounded-xl text-outline hover:text-on-surface transition-all"><Edit3 className="w-5 h-5" /></button>
                                       <button className="p-3 hover:bg-white hover:shadow-sm rounded-xl text-outline hover:text-on-surface transition-all"><Monitor className="w-5 h-5" /></button>
                                       <button className="p-3 hover:bg-white hover:shadow-sm rounded-xl text-outline hover:text-on-surface transition-all"><Search className="w-5 h-5" /></button>
                                       <div className="w-px h-6 bg-outline-variant mx-2" />
                                       <button className="px-3 text-xs font-black hover:text-primary transition-colors">69%</button>
                                       <button className="p-3 hover:bg-white hover:shadow-sm rounded-xl text-outline hover:text-on-surface transition-all"><Maximize2 className="w-5 h-5" /></button>
                                    </div>
                                    
                                    <button className="px-8 py-3 bg-primary text-white rounded-xl font-black shadow-lg shadow-primary/20 flex items-center gap-3 hover:translate-y-[-2px] transition-all active:scale-95">
                                       <Download className="w-5 h-5" /> 下载资源
                                    </button>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </motion.div>
                   )}

                   {viewDetail.type === 'discussion' && (
                     <motion.div 
                       initial={{ y: "100%" }}
                       animate={{ y: 0 }}
                       exit={{ y: "100%" }}
                       transition={{ type: "spring", damping: 30, stiffness: 300 }}
                       className="fixed inset-0 z-[101] bg-white flex flex-col overflow-hidden"
                     >
                        {/* Header Overlay */}
                        <header className="h-20 border-b border-outline-variant/30 px-10 flex items-center justify-between bg-white/80 backdrop-blur-xl shrink-0 z-20">
                           <div className="flex items-center gap-6">
                              <button 
                                onClick={() => setViewDetail(null)}
                                className="p-4 hover:bg-surface-container rounded-full transition-all active:scale-90"
                              >
                                 <ArrowLeft className="w-8 h-8" />
                              </button>
                              <div className="h-10 w-px bg-outline-variant" />
                              <h2 className="text-2xl font-black tracking-tight">{viewDetail.data.title}</h2>
                           </div>
                           <button className="px-10 py-3 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-3">
                              <Send className="w-5 h-5" /> 发布新话题
                           </button>
                        </header>

                        <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#F0F7FF] to-white custom-scrollbar">
                           <div className="max-w-5xl mx-auto py-16 px-8 space-y-16">
                              {/* Hero Card */}
                              <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl shadow-blue-500/5 border border-outline-variant/20 flex gap-12 items-start relative overflow-hidden group">
                                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl transition-all group-hover:bg-primary/10" />
                                 <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden shrink-0 shadow-2xl border-6 border-white bg-surface-container transform transition-transform group-hover:scale-105 duration-700">
                                    <img src={viewDetail.data.img} className="w-full h-full object-cover" alt="" />
                                 </div>
                                 <div className="flex-1 space-y-8 relative">
                                    <div className="flex gap-4">
                                       <span className="px-5 py-1.5 bg-blue-50 text-primary text-xs font-black rounded-full border border-blue-100 shadow-sm">热门讨论</span>
                                       <span className="px-5 py-1.5 bg-surface-container text-outline text-xs font-black rounded-full border border-outline-variant shadow-sm">项目一 直播销售认知</span>
                                    </div>
                                    <h2 className="text-4xl font-black text-on-surface leading-tight tracking-tighter">{viewDetail.data.title}</h2>
                                    <div className="flex items-center gap-10 text-xs font-black text-outline">
                                       <span className="flex items-center gap-2"><FileText className="w-5 h-5 text-primary/40" /> 51 阅读量</span>
                                       <span className="flex items-center gap-2"><MessageSquare className="w-5 h-5 text-primary" /> 6 讨论量</span>
                                    </div>
                                    <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/40 shadow-inner">
                                       <p className="text-on-surface-variant font-semibold leading-relaxed text-lg">
                                         讨论描述：探讨直播销售是如何从早期的电视购物演变而来，分析其成为现代商业活动中重要组成部分的原因。讨论直播技术的进步如何推动了直播销售的发展，以及它为商家和消费者带来的变革。
                                       </p>
                                    </div>
                                 </div>
                              </div>

                              {/* Comment Box */}
                              <div className="bg-white rounded-[3rem] p-8 border-2 border-primary/20 flex gap-8 shadow-xl shadow-primary/5 focus-within:ring-4 ring-primary/5 transition-all">
                                 <div className="w-16 h-16 rounded-3xl overflow-hidden shrink-0 bg-surface-container-highest border-4 border-white shadow-xl">
                                    <img src="https://i.pravatar.cc/100?img=11" className="w-full h-full object-cover" alt="" />
                                 </div>
                                 <div className="flex-1 space-y-6">
                                    <textarea 
                                      placeholder="分享你的见解和观察..." 
                                      className="w-full bg-transparent border-none outline-none resize-none text-xl font-bold text-on-surface placeholder:text-outline h-32 leading-relaxed"
                                    />
                                    <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
                                       <div className="flex gap-4">
                                          <button className="p-3 hover:bg-surface-container rounded-xl text-outline transition-all"><Plus className="w-6 h-6" /></button>
                                       </div>
                                       <button className="px-12 py-3 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                                          发布回复
                                       </button>
                                    </div>
                                 </div>
                              </div>

                              {/* replies list */}
                              <div className="space-y-12">
                                 {[
                                   { user: '星语心愿6884', time: '2025-07-02 10:48', text: '我觉得直播销售不仅是技术的提升，更是交互方式的彻底改变。这种即时交流极大地降低了沟通成本和信任壁垒。从前我们要看图写话，现在是活生生的互动，这种体感是静态画面无法比拟的。', likes: 12, replies: 3 },
                                   { user: '风轻云淡7447', time: '2025-07-01 17:33', text: '直播销售的基本概念与发展历程反映了媒介形态的迁移。从单一向度到多维共时，每一个节点都值得深究。', likes: 8, replies: 1 },
                                 ].map((reply, i) => (
                                   <div key={i} className="flex gap-8 group animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                                      <div className="w-16 h-16 rounded-3xl overflow-hidden shrink-0 bg-surface-container border-4 border-white shadow-xl transform transition-transform group-hover:scale-110">
                                         <img src={`https://i.pravatar.cc/100?img=${i+30}`} className="w-full h-full object-cover" alt="" />
                                      </div>
                                      <div className="flex-1 space-y-4">
                                         <div className="flex items-center gap-4">
                                            <span className="font-black text-lg">{reply.user}</span>
                                            <span className="text-xs font-black text-outline/60">{reply.time}</span>
                                         </div>
                                         <div className="text-on-surface-variant text-lg font-semibold leading-relaxed bg-white p-8 rounded-[2.5rem] rounded-tl-none shadow-sm border border-outline-variant/30 transition-all hover:shadow-xl hover:border-primary/20">
                                            {reply.text}
                                         </div>
                                         <div className="flex items-center gap-10 text-xs font-black text-outline ml-4">
                                            <button className="flex items-center gap-2.5 hover:text-primary transition-colors group/btn">
                                               <ThumbsUp className="w-5 h-5 group-hover/btn:scale-125 transition-transform" /> {reply.likes} 赞
                                            </button>
                                            <button className="flex items-center gap-2.5 hover:text-primary transition-colors group/btn">
                                               <MessageSquare className="w-5 h-5 group-hover/btn:scale-125 transition-transform" /> {reply.replies} 回复
                                            </button>
                                         </div>
                                      </div>
                                   </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </motion.div>
                   )}
                </motion.div>
             )}

             {isExamining ? (
                <motion.div 
                  key="exam-interface"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="fixed inset-0 z-[100] bg-white flex flex-col overflow-hidden"
                >
                   {/* Exam Header */}
                   <header className="h-20 border-b border-outline-variant px-12 flex items-center justify-between bg-white shrink-0 shadow-lg relative z-10">
                      <div className="flex items-center gap-8">
                         <div className="space-y-1">
                            <h2 className="text-2xl font-black tracking-tight">综合测验</h2>
                            <p className="text-[10px] font-black text-outline uppercase tracking-widest ">Comprehensive Test V1.0</p>
                         </div>
                         <div className="h-10 w-px bg-outline-variant" />
                         <span className="bg-orange-50 text-orange-600 text-xs font-black px-4 py-1.5 rounded-full border border-orange-100 shadow-sm">满分100分</span>
                      </div>
                      <div className="flex items-center gap-6">
                         <button 
                           onClick={() => setIsExamining(false)}
                           className="px-8 py-3 text-outline font-black text-sm hover:text-on-surface transition-colors"
                         >
                            暂时退出
                         </button>
                         <button className="px-12 py-3 bg-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all">
                            确认并预览试卷
                         </button>
                      </div>
                   </header>
                   
                   <div className="flex-1 flex overflow-hidden bg-[#F0F7FF]">
                      {/* Sidebar */}
                      <aside className="w-80 bg-white border-r border-outline-variant p-10 flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                         <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-500/30 mb-12 flex flex-col items-center justify-center space-y-4 relative overflow-hidden group">
                           <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.2),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <h3 className="text-5xl font-black tracking-tighter">不限时</h3>
                            <div className="w-full space-y-2 relative">
                               <div className="flex justify-between text-[10px] font-black tracking-widest uppercase opacity-70">
                                  <span>进度 STATUS</span>
                                  <span>0 / 50</span>
                               </div>
                               <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden shadow-inner">
                                  <div className="h-full w-[2%] bg-white rounded-full shadow-lg" />
                               </div>
                            </div>
                         </div>
                         
                         <div className="flex-1 flex flex-col overflow-hidden">
                            <div className="flex items-center justify-between mb-8">
                               <h4 className="font-black text-sm tracking-tight">答题卡 CARD</h4>
                               <div className="flex items-center gap-4 text-[10px] font-black text-outline">
                                  <span className="flex items-center gap-2"><div className="w-3 h-2 rounded-full bg-primary" /> 已答</span>
                                  <span className="flex items-center gap-2"><div className="w-3 h-2 rounded-full border-2 border-outline-variant" /> 未答</span>
                               </div>
                            </div>
                            <div className="grid grid-cols-5 gap-4 overflow-y-auto pr-2 custom-scrollbar">
                               {Array.from({ length: 50 }).map((_, i) => (
                                 <button 
                                   key={i} 
                                   className={cn(
                                     "aspect-square rounded-2xl flex items-center justify-center text-sm font-black transition-all transform active:scale-90",
                                     i === 0 ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105" : "border-2 border-outline-variant text-outline hover:border-primary hover:text-primary"
                                   )}
                                 >
                                   {i + 1}
                                 </button>
                               ))}
                            </div>
                         </div>
                      </aside>
                      
                      {/* Question Area */}
                      <div className="flex-1 overflow-y-auto p-16 bg-white/40 backdrop-blur-3xl relative flex flex-col items-center">
                         <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0057C2 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
                         
                         <div className="w-full max-w-4xl space-y-12 relative pb-20">
                            <div className="bg-white rounded-[3.5rem] p-20 shadow-2xl shadow-blue-500/5 border border-outline-variant/30 min-h-[65vh] flex flex-col relative overflow-hidden group">
                               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/50 to-primary/0" />
                               
                               <div className="flex-1 space-y-12">
                                  <div className="space-y-6">
                                     <div className="flex items-center gap-4">
                                        <span className="px-5 py-1.5 bg-blue-50 text-primary text-xs font-black rounded-full border border-blue-100">1. 单选题</span>
                                        <span className="text-sm font-black text-outline opacity-40">1.5 pts</span>
                                     </div>
                                     <p className="text-on-surface-variant text-3xl font-black leading-tight tracking-tight">
                                        主播在直播间里对商品进行加工、制作，向用户展示商品经过加工后的真实状态的直播形式属于 ( )。
                                     </p>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 gap-5">
                                     {[
                                       { label: 'A', text: '现场制作并体验式直播' },
                                       { label: 'B', text: '商品分享式直播' },
                                       { label: 'C', text: '产地直销式直播' },
                                       { label: 'D', text: '展示日常式直播' },
                                     ].map((opt, i) => (
                                       <button 
                                         key={i} 
                                         className="w-full flex items-center gap-6 p-8 rounded-[2.5rem] border-2 border-outline-variant hover:border-primary hover:bg-blue-50/50 transition-all text-left font-black group/opt shadow-sm"
                                       >
                                          <div className="w-12 h-12 rounded-full border-2 border-outline-variant bg-white flex items-center justify-center text-lg font-black group-hover/opt:border-primary group-hover/opt:bg-primary group-hover/opt:text-white transition-all transform group-active/opt:scale-90">
                                             {opt.label}
                                          </div>
                                          <span className="text-on-surface-variant text-xl tracking-tight group-hover/opt:text-primary transition-colors">{opt.text}</span>
                                       </button>
                                     ))}
                                  </div>
                               </div>
                               
                               <div className="flex justify-center gap-8 pt-16 mt-auto border-t border-outline-variant/20">
                                  <button className="px-14 py-4 bg-surface-container rounded-3xl font-black text-lg text-outline opacity-30 cursor-not-allowed">
                                     上一题 PREV
                                   </button>
                                  <button className="px-20 py-4 bg-primary text-white rounded-3xl font-black text-lg shadow-2xl shadow-primary/30 transform hover:scale-105 active:scale-95 transition-all">
                                     下一题 NEXT
                                  </button>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                </motion.div>
             ) : activeTab === 'study' ? (
                <motion.div 
                  key="study-view"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,87,194,0.05)] border border-outline-variant/30 min-h-[120vh] p-16 relative overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />
                  
                  <div className="relative">
                    <div className="flex flex-col items-center mb-16">
                       <div 
                         onClick={() => setShowGlobalBookSwitcher(true)}
                         className="flex items-center gap-2 px-4 py-1 bg-primary/5 rounded-full border border-primary/10 cursor-pointer hover:bg-primary/10 transition-colors mb-4 group"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-primary" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">切换数字教材：《{textbook.title}》</span>
                          <ChevronDown className="w-3 h-3 text-primary group-hover:translate-y-0.5 transition-transform" />
                       </div>
                       <h2 className="text-4xl font-black text-on-surface italic tracking-tight relative text-center">
                         {selectedChapter === 'abstract' ? '内容摘要' : 
                          selectedChapter === 'preface' ? '前言' : 
                         '直播销售认知'}
                         <div className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/20 rounded-full" />
                       </h2>
                    </div>

                    <div className="space-y-10 text-lg leading-relaxed text-on-surface-variant font-medium">
                      {selectedChapter === 'abstract' ? (
                        <>
                          <p>
                            本书结合直播销售行业发展现状，以 <span className="text-on-surface font-black border-b-2 border-primary/20 bg-primary/5 px-1">项目任务式结构</span> 对教材内容进行组织编写，系统化讲解了直播销售各个环节的实施流程、策略和技巧。
                          </p>
                          <p>
                            围绕直播销售的理论知识及实践技能，将典型工作任务拆分为10个项目，分别是：直播销售认知、直播市场调研与定位、直播平台选择与基础设置、直播选品与规划、直播策划与准备、主播人设打造、直播销售、直播引流、直播突发情况处理和直播效果分析。
                          </p>
                        </>
                      ) : selectedChapter === 'preface' ? (
                        <p>这是前言内容。数字教材的发展为教育带来了新的机遇。</p>
                      ) : (
                        <>
                          <h4 className="text-2xl font-black text-on-surface mb-4">1.1 直播销售概述</h4>
                          <p>直播销售作为电子商务的新形态，近年来得到了飞速发展。</p>
                          <div className="p-8 bg-surface-container-low rounded-3xl border-l-[6px] border-primary/30 space-y-4">
                            <h5 className="font-bold text-on-surface flex items-center gap-2">
                               <StickyNote className="w-5 h-5 text-primary" /> 学习提示
                            </h5>
                            <p className="text-sm">重点关注直播三要素：人、货、场。思考这三者如何在当前技术背景下进行重组。</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="absolute bottom-10 right-10 w-12 h-8 bg-surface-container flex items-center justify-center rounded-lg text-xs font-black text-outline">
                    {currentPage}
                  </div>
                </motion.div>
             ) : (
                <motion.div 
                  key="non-study-view" 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-7xl mx-auto px-4 overflow-y-auto"
                >
                  {activeTab === 'resources' && (
                    <div className="space-y-8 pb-10">
                       <div className="flex items-center justify-between mb-6">
                          <div className="flex gap-4">
                             <select className="bg-white border border-outline-variant rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary">
                                <option>全部章节</option>
                             </select>
                             <select className="bg-white border border-outline-variant rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary">
                                <option>全部类型</option>
                             </select>
                          </div>
                          <div className="flex bg-white rounded-xl border border-outline-variant p-1">
                             <button className="px-4 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg">全部状态</button>
                             <button className="px-4 py-1.5 text-outline text-[10px] font-black rounded-lg hover:bg-surface-container">已完成</button>
                             <button className="px-4 py-1.5 text-outline text-[10px] font-black rounded-lg hover:bg-surface-container">未完成</button>
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {[
                            { title: '直播销售概述', type: 'PPT', chapter: '项目一 直播销售认知' },
                            { title: '直播电商基础认知', type: 'VIDEO', chapter: '项目一 直播销售认知' },
                            { title: '直播销售岗位职责及要求', type: 'PPT', chapter: '项目一 直播销售认知' },
                            { title: '直播电商岗位认知', type: 'VIDEO', chapter: '项目一 直播销售认知' },
                            { title: '直播销售——主播岗位认知', type: 'VIDEO', chapter: '项目一 直播销售认知' },
                            { title: '直播销售相关法律', type: 'PDF', chapter: '项目一 直播销售认知' },
                            { title: '直播平台管理规定', type: 'PDF', chapter: '项目一 直播销售认知' },
                            { title: '直播营销行为规范认知', type: 'VIDEO', chapter: '项目一 直播销售认知' },
                          ].map((res, i) => (
                            <div key={i} className="group bg-white rounded-2xl border border-outline-variant overflow-hidden hover:shadow-xl transition-all duration-500">
                               <div 
                                 onClick={() => setViewDetail({ type: 'resource', data: res })}
                                 className="aspect-video bg-surface-container relative overflow-hidden cursor-pointer"
                               >
                                  <img 
                                    src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80&sig=${i}`} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                    alt=""
                                  />
                                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                  <div className="absolute top-3 right-3 bg-green-500 text-white p-1 rounded-full shadow-lg">
                                     <ArrowRight className="w-3 h-3 rotate-[-45deg]" />
                                  </div>
                                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[8px] font-black text-primary">
                                     {res.type}
                                  </div>
                               </div>
                               <div className="p-4">
                                  <p className="text-[10px] text-outline font-black mb-1 truncate">{res.chapter}</p>
                                  <h4 className="font-bold text-sm text-on-surface line-clamp-1 mb-4 cursor-pointer hover:text-primary transition-colors" onClick={() => setViewDetail({ type: 'resource', data: res })}>{res.title}</h4>
                                  <div className="flex items-center justify-between">
                                     <span className="flex items-center gap-1 text-[10px] text-outline">
                                        <FileText className="w-3 h-3" /> 原书配套
                                     </span>
                                     <Bookmark className="w-3 h-3 text-outline hover:text-primary transition-colors cursor-pointer" />
                                  </div>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  )}

                  {activeTab === 'homework' && (
                    <div className="space-y-8 pb-10">
                       <div className="flex items-center justify-between mb-8">
                          <select className="bg-white border border-outline-variant rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary">
                             <option>全部章节</option>
                          </select>
                          <div className="flex bg-white rounded-xl border border-outline-variant p-1">
                             <button className="px-6 py-2 bg-primary text-white text-xs font-black rounded-lg">全部状态</button>
                             <button className="px-6 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">已完成</button>
                             <button className="px-6 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">未完成</button>
                          </div>
                       </div>

                       <div className="space-y-12">
                          {[
                            { 
                              chapter: '项目一 直播销售认知', 
                              tasks: [
                                { title: '作业1', status: 'viewed', color: 'bg-emerald-500' },
                                { title: '作业2', status: 'not-started', color: 'bg-blue-600' }
                              ]
                            },
                            { 
                              chapter: '项目二 直播市场调研与定位', 
                              tasks: [
                                { title: '作业3', status: 'not-started', color: 'bg-blue-600' }
                              ]
                            }
                          ].map((group, i) => (
                            <div key={i} className="space-y-4">
                               <h3 className="text-sm font-black text-on-surface">{group.chapter}</h3>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  {group.tasks.map((task, j) => (
                                    <div key={j} className="bg-white rounded-3xl p-6 border border-outline-variant flex items-center justify-between hover:shadow-lg transition-all">
                                       <div className="flex items-center gap-4">
                                          <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg", task.status === 'viewed' ? "bg-emerald-500" : "bg-blue-600")}>
                                             <Package className="w-6 h-6" />
                                          </div>
                                          <div>
                                             <h4 className="font-black text-sm">{task.title}</h4>
                                             <p className="text-[10px] text-outline font-bold flex items-center gap-1">
                                                <Bookmark className="w-3 h-3" /> 原书配套
                                             </p>
                                          </div>
                                       </div>
                                       <div className="flex items-center gap-3">
                                          <button className="flex items-center gap-1 px-4 py-2 hover:bg-surface-container rounded-xl text-[10px] font-black transition-all">
                                             <ArrowRight className="w-3 h-3" /> 跳转
                                          </button>
                                          <button 
                                            onClick={() => setViewDetail({ type: 'homework', data: task })}
                                            className={cn(
                                              "px-6 py-2 rounded-xl text-[10px] font-black text-white transition-all shadow-lg",
                                              task.status === 'viewed' ? "bg-emerald-500 shadow-emerald-500/20" : "bg-blue-600 shadow-blue-600/20"
                                            )}
                                          >
                                             {task.status === 'viewed' ? '去查看' : '去做题'}
                                          </button>
                                       </div>
                                    </div>
                                  ))}
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  )}

                  {activeTab === 'training' && (
                    <div className="space-y-8 pb-10">
                       <div className="flex items-center justify-between mb-8">
                          <select className="bg-white border border-outline-variant rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary">
                             <option>全部章节</option>
                          </select>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {[
                            { title: '形象设计', desc: '形像设计' },
                            { title: '商品展示', desc: '商品展示' },
                            { title: '直播复盘', desc: '直播复盘' },
                          ].map((item, i) => (
                            <div key={i} className="bg-white rounded-3xl p-8 border border-outline-variant hover:shadow-xl transition-all relative overflow-hidden group">
                               <div className="absolute top-4 left-4 bg-primary text-white text-[8px] font-black px-2 py-1 rounded-full flex items-center gap-1">
                                  <div className="w-1 h-1 bg-white rounded-full animate-pulse" /> 进行中
                               </div>
                               <div className="pt-8 space-y-4">
                                  <h4 className="text-lg font-black">{item.title}</h4>
                                  <p className="text-xs text-outline font-medium">{item.desc}</p>
                                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
                                     <button className="flex items-center gap-2 px-4 py-2 hover:bg-surface-container rounded-xl text-xs font-bold transition-all">
                                        <ArrowRight className="w-3.5 h-3.5" /> 跳转
                                     </button>
                                     <button className="px-6 py-2 bg-primary text-white rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:opacity-100 transition-all">
                                        开始任务
                                     </button>
                                  </div>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  )}

                  {activeTab === 'discussion' && (
                    <div className="space-y-8 pb-10">
                       <div className="flex items-center justify-between mb-8">
                          <select className="bg-white border border-outline-variant rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary">
                             <option>全部章节</option>
                          </select>
                       </div>
                       <div className="space-y-6">
                          <h3 className="text-sm font-black text-on-surface">项目一 直播销售认知</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             {[
                               { title: '直播销售的基本概念与发展历程', views: 51, replies: 6, img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80' },
                               { title: '直播销售提供即时互动和信任构建', views: 12, replies: 2, img: 'https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=400&q=80' },
                             ].map((topic, i) => (
                               <div key={i} className="bg-white rounded-3xl p-6 border border-outline-variant flex gap-6 hover:shadow-lg transition-all group">
                                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                                     <img src={topic.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                                  </div>
                                  <div className="flex-1 flex flex-col justify-between py-1">
                                     <div>
                                        <h4 className="font-black text-sm mb-2">{topic.title}</h4>
                                        <div className="flex items-center gap-4 text-[10px] text-outline font-bold">
                                           <span className="flex items-center gap-1.5"><FileText className="w-3 h-3" /> 阅读量 {topic.views}</span>
                                           <span className="flex items-center gap-1.5"><MessageSquare className="w-3 h-3" /> 讨论量 {topic.replies}</span>
                                        </div>
                                     </div>
                                     <div className="flex items-center justify-end gap-3 pt-2">
                                        <button className="flex items-center gap-1 px-4 py-1.5 hover:bg-surface-container rounded-lg text-[10px] font-black transition-all">
                                           <ArrowRight className="w-3 h-3" /> 跳转
                                        </button>
                                        <button 
                                          onClick={() => setViewDetail({ type: 'discussion', data: topic })}
                                          className="px-6 py-1.5 bg-primary text-white rounded-lg text-[10px] font-black shadow-lg shadow-primary/20 transition-all"
                                        >
                                           参与讨论
                                        </button>
                                     </div>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'exam' && (
                    <div className="space-y-8 pb-10">
                       <div className="flex gap-4 mb-8">
                          <div className="flex bg-white rounded-xl border border-outline-variant p-1">
                             <button className="px-8 py-2 bg-primary text-white text-xs font-black rounded-lg shadow-lg shadow-primary/10">全部</button>
                             <button className="px-8 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">进行中</button>
                             <button className="px-8 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">已结束</button>
                             <button className="px-8 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">未开始</button>
                          </div>
                       </div>
                       <div className="max-w-md">
                          <div className="bg-white rounded-3xl border border-outline-variant overflow-hidden hover:shadow-2xl transition-all group">
                             <div className="p-6 border-b border-outline-variant/30 space-y-4">
                                <div className="flex gap-2">
                                   <span className="bg-primary text-white text-[8px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                                      <div className="w-1 h-1 bg-white rounded-full animate-pulse" /> 进行中
                                   </span>
                                   <span className="bg-orange-50 text-orange-600 text-[8px] font-black px-2 py-0.5 rounded-full">答题不限制</span>
                                </div>
                                <h4 className="text-lg font-black group-hover:text-primary transition-colors">综合测验</h4>
                             </div>
                             <div className="p-6 bg-surface-container-low/50 space-y-4">
                                <div className="flex items-center gap-3 text-xs font-bold text-outline">
                                   <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                      <PlayCircle className="w-4 h-4 text-primary" />
                                   </div>
                                   <span>答题限时：不限制</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-bold text-outline">
                                   <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                      <Users className="w-4 h-4 text-primary" />
                                   </div>
                                   <span>截止时间：不限制</span>
                                </div>
                                <div className="pt-4 flex justify-end">
                                   <button 
                                     onClick={() => setIsExamining(true)}
                                     className="px-8 py-2.5 bg-primary text-white rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:opacity-100 transition-all active:scale-95"
                                   >
                                      开始考试
                                   </button>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'notes' && (
                    <div className="h-[60vh] flex flex-col items-center justify-center space-y-6 pb-10">
                       <div className="flex bg-white rounded-xl border border-outline-variant p-1 mb-8 self-end">
                          <button className="px-6 py-2 bg-primary text-white text-xs font-black rounded-lg">章节顺序</button>
                          <button className="px-6 py-2 text-outline text-xs font-black rounded-lg hover:bg-surface-container">时间顺序</button>
                       </div>
                       <img src="https://img.icons8.com/clouds/200/empty-box.png" className="w-48 h-48 opacity-50" />
                       <p className="text-sm font-black text-outline">暂无资源内容，可筛选其他进行查看</p>
                    </div>
                  )}

                  {activeTab === 'data' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-10">
                       {[
                         { label: '学习时长', value: '12', unit: '小时', color: 'text-blue-500' },
                         { label: '完成任务', value: '45', unit: '%', color: 'text-emerald-500' },
                         { label: '平均成绩', value: '88', unit: '分', color: 'text-orange-500' },
                         { label: '测验排名', value: '5', unit: '名', color: 'text-purple-500' },
                       ].map((stat, i) => (
                         <div key={i} className="bg-white rounded-3xl p-8 border border-outline-variant shadow-sm hover:shadow-xl transition-all">
                            <p className="text-xs font-black text-outline uppercase tracking-widest mb-4">{stat.label}</p>
                            <div className="flex items-baseline gap-2">
                               <span className={cn("text-4xl font-black", stat.color)}>{stat.value}</span>
                               <span className="text-sm font-bold text-outline">{stat.unit}</span>
                            </div>
                         </div>
                       ))}
                    </div>
                  )}
                </motion.div>
             )}
           </AnimatePresence>
        </main>
      </div>

      {/* Bottom Control Bar */}
      <footer className="h-16 bg-white border-t border-outline-variant flex items-center justify-center px-6 z-50">
        <div className="flex items-center gap-8 bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-2 shadow-sm">
           <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-lg transition-all text-on-surface-variant">
             <Type className="w-4 h-4" />
             <span className="text-xs font-bold">字体</span>
           </button>
           
           <div className="flex items-center gap-4">
              <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} className="p-1 hover:text-primary transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-xs font-black">
                 <input 
                   type="text" 
                   value={currentPage} 
                   onChange={(e) => setCurrentPage(parseInt(e.target.value) || 1)}
                   className="w-10 h-7 bg-white border border-outline-variant rounded text-center focus:outline-none focus:border-primary transition-all"
                 />
                 <span className="text-outline">/ {totalPages}</span>
              </div>
              <button onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} className="p-1 hover:text-primary transition-colors">
                 <ArrowRight className="w-5 h-5" />
              </button>
           </div>

           <div className="w-px h-4 bg-outline-variant" />

           <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-lg transition-all text-on-surface-variant group">
             <Bookmark className="w-4 h-4 group-hover:fill-primary/20 transition-all" />
             <span className="text-xs font-bold">书签</span>
           </button>

           <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-lg transition-all text-on-surface-variant group">
             <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
             <span className="text-xs font-bold">添加</span>
           </button>
        </div>
        
        <div className="absolute right-6 flex items-center gap-4">
           <div className="w-48 h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex items-center">
             <div className="h-full bg-primary transition-all duration-1000" style={{ width: '12%' }} />
           </div>
           <span className="text-[10px] font-black text-primary">12% 已读</span>
        </div>
      </footer>
    </div>
  );
}
