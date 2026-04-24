import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { MOCK_TEXTBOOKS } from '../constants';
import { 
  ChevronLeft, 
  Bell, 
  ChevronRight,
  BookOpen,
  Lock,
  FileText,
  Image as ImageIcon,
  PlayCircle,
  Headphones,
  FileQuestion
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function TextbookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isTeacherPath = location.pathname.startsWith('/teacher');
  const basePath = isTeacherPath ? '/teacher' : '/student';
  
  const [activeTab, setActiveTab] = useState<'intro' | 'resources'>('intro');
  const textbook = MOCK_TEXTBOOKS.find(t => t.id === id) || MOCK_TEXTBOOKS[0];

  const resourceData = [
    { name: 'PPT', value: 20 },
    { name: '图片', value: 100 },
    { name: '视频', value: 200 },
    { name: '音频', value: 15 },
    { name: '试卷', value: 25 },
    { name: '实训', value: 30 },
  ];

  const resourceBreakdown = [
    { label: 'PPT', count: 10, icon: FileText, color: 'text-orange-500 bg-orange-50' },
    { label: '图片', count: 100, icon: ImageIcon, color: 'text-blue-500 bg-blue-50' },
    { label: '视频', count: 200, icon: PlayCircle, color: 'text-rose-500 bg-rose-50' },
    { label: '音频', count: 50, icon: Headphones, color: 'text-purple-500 bg-purple-50' },
    { label: '课件', count: 15, icon: BookOpen, color: 'text-emerald-500 bg-emerald-50' },
    { label: '题库', count: 80, icon: FileQuestion, color: 'text-amber-500 bg-amber-50' },
  ];

  const catalog = [
    { id: '1', title: '内容摘要', count: '0', icon: 'chevron' },
    { id: '2', title: '前言', count: '0', icon: 'chevron' },
    { 
      id: 'p1', 
      title: '项目一 直播销售认知', 
      isOpen: true,
      children: [
        { title: '任务一 直播销售概述' },
        { title: '任务二 直播销售岗位职责及要求' },
        { title: '任务三 直播销售相关法律及平台规定' },
      ]
    },
    { 
      id: 'p2', 
      title: '项目二 直播市场调研与定位', 
      locked: true,
      children: [
        { title: '任务一 直播市场调研' },
        { title: '任务二 直播市场定位' },
      ]
    },
    { 
      id: 'p3', 
      title: '项目三 直播平台选择与基础设置', 
      locked: true,
      children: [
        { title: '任务一 直播平台选择' },
        { title: '任务二 直播平台基础设置' },
      ]
    },
    { 
      id: 'p4', 
      title: '项目四 直播进选与规划', 
      locked: true,
      children: [
        { title: '任务一 直播产品选择' },
        { title: '任务二 直播产品结构规划' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F0F7FF] relative pb-20">
      {/* Header */}
      <header className="h-16 px-6 bg-white border-b border-outline-variant flex items-center justify-between sticky top-0 z-50">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-surface-container rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-on-surface" />
        </button>
        <h1 className="text-lg font-bold text-on-surface">教材详情</h1>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-container rounded-full text-outline transition-all">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">
            <img src="https://i.pravatar.cc/100?img=11" className="w-full h-full object-cover" alt="avatar" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-8 space-y-8">
        {/* Textbook Top Card */}
        <section className="bg-white/80 backdrop-blur-xl border border-white rounded-[2.5rem] p-10 flex flex-col md:flex-row gap-10 shadow-[0_10px_40px_rgba(0,87,194,0.05)]">
          <div className="w-48 h-64 flex-shrink-0 bg-surface-container rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:rotate-2 transition-transform duration-500">
            <img src={textbook.cover} className="w-full h-full object-cover" alt="book cover" />
          </div>
          <div className="flex-1 flex flex-col justify-between py-2">
            <div className="space-y-4">
               <h2 className="text-4xl font-black text-on-surface tracking-tight leading-tight">《{textbook.title}》</h2>
               <p className="text-on-surface-variant font-medium text-lg">{textbook.ownerName} 等 著</p>
               
               <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 pt-4">
                  {[
                    { label: '出版社', value: '中国高等教育出版社' },
                    { label: '编辑', value: '电子专委会' },
                    { label: '出版日期', value: '2023.10' },
                    { label: '出版状态', value: '正式出版' },
                    { label: '页数', value: '348 页' },
                    { label: '字数', value: '45.2 万字' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-xs text-outline font-medium w-16">{item.label}：</span>
                      <span className="text-xs font-bold text-on-surface">{item.value}</span>
                    </div>
                  ))}
               </div>
            </div>

            <div className="flex items-center justify-between pt-8">
               <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`${basePath}/reader/${textbook.id}`)}
                className="bg-primary text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 shadow-[0_20px_50px_rgba(0,87,194,0.2)] hover:shadow-[0_20px_60px_rgba(0,87,194,0.3)] transition-all"
               >
                 <BookOpen className="w-5 h-5" />
                 立即开始学习 
                 <ChevronRight className="w-5 h-5" />
               </motion.button>
               <div className="flex items-center gap-3 bg-white/50 px-6 py-3 rounded-2xl border border-white/50">
                  <div className="flex -space-x-3">
                    {[21, 22, 23].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-surface-container flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-outline">550+ 人正在学习</span>
               </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            {/* Tabs */}
            <div className="flex items-center gap-8 border-b border-outline-variant/30 px-2">
              {[
                { id: 'intro', label: '教材简介' },
                { id: 'resources', label: '资源详情' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "py-4 text-lg font-black transition-all relative",
                    activeTab === tab.id ? "text-primary" : "text-outline hover:text-on-surface"
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full shadow-[0_-2px_10px_rgba(0,87,194,0.5)]"
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'intro' ? (
                <motion.div 
                  key="intro"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[2.5rem] p-10 border border-outline-variant/50 shadow-sm space-y-8">
                    <section className="space-y-4">
                      <h3 className="text-xl font-bold flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary" /> 本书特色
                      </h3>
                      <p className="text-on-surface-variant leading-relaxed text-lg">
                        本书结合直播销售行业发展现状，以 <span className="font-bold text-on-surface">项目任务式结构</span> 对教材内容进行组织编写，系统化讲解了直播销售各个环节的实施流程、策略和技巧。
                      </p>
                      <p className="text-on-surface-variant leading-relaxed text-lg">
                        围绕 <span className="font-bold text-primary underline underline-offset-4 decoration-2">直播销售的理论知识及实践技能</span>，将典型工作任务拆分为10个项目，分别为：直播销售认知、直播市场调研与定位、直播平台选择与基础设置、直播选品与规划、直播策划与准备、主播人设打造、直播销售、直播引流、直播突发情况处理和直播效果分析。
                      </p>
                    </section>
                    
                    <section className="space-y-4">
                      <h3 className="text-xl font-bold flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary" /> 内容摘要
                      </h3>
                      <p className="text-on-surface-variant leading-relaxed text-lg">
                        本书知识新颖、结构清晰、实操性强，突出系统化知识的提炼与总结，强调实践能力的培养。本书以 <span className="font-bold text-primary underline underline-offset-4 decoration-2">直播销售的相关运营知识</span> 为核心，将 <span className="font-bold text-on-surface">知识目标、技能目标</span> 和 <span className="font-bold text-on-surface">素质目标</span> 巧妙融入到各项任务之中，便于学生对知识内容的吸收理解。
                      </p>
                      <p className="text-on-surface-variant leading-relaxed text-lg">
                        在每个项目开始前，先对项目任务进行拆分，使学生明确项目学习的重点。并为各个任务设置统一主题情境，将主题贯穿于任务实施的讲解中，按照任务实施流程对各个任务操作步骤进行讲解，使学生深入情境，快速掌握直播销售各个环节的技能操作。同时又配备了案例等知识的应用，而且使学生也能够掌握相关技能与职业素养的实际关联，提升学生综合素质。
                      </p>
                    </section>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="resources"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[2.5rem] p-10 border border-outline-variant/50 shadow-sm space-y-12">
                    <section className="space-y-6">
                       <h3 className="text-xl font-bold flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-primary" /> 资源分布
                       </h3>
                       <div className="flex flex-col md:flex-row gap-8 items-center">
                          <div className="w-full h-64">
                            <ResponsiveContainer width="100%" height="100%">
                               <BarChart data={resourceData}>
                                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#666' }} />
                                  <YAxis hide />
                                  <Tooltip cursor={{ fill: 'rgba(0,87,194,0.05)' }} contentStyle={{ borderRadius: '12px', border: 'none', shadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                  <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                                    {resourceData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={index === 2 ? '#3B82F6' : '#93C5FD'} />
                                    ))}
                                  </Bar>
                               </BarChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="w-full md:w-48 grid grid-cols-1 gap-4">
                             <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                                <p className="text-[10px] font-black uppercase text-primary tracking-widest mb-1">资源总量</p>
                                <p className="text-2xl font-black text-on-surface">1590 <span className="text-xs font-bold text-outline uppercase ml-1">个</span></p>
                             </div>
                             <div className="p-4 bg-secondary/5 rounded-2xl border border-secondary/10">
                                <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">资源种类</p>
                                <p className="text-2xl font-black text-on-surface">6 <span className="text-xs font-bold text-outline uppercase ml-1">种</span></p>
                             </div>
                          </div>
                       </div>
                    </section>

                    <section className="space-y-6">
                       <h3 className="text-xl font-bold flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-secondary" /> 资源明细
                       </h3>
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                          {resourceBreakdown.map((res, i) => (
                            <div key={i} className="group bg-surface-container-low border border-outline-variant/50 rounded-2xl p-6 flex flex-col items-center gap-4 hover:shadow-xl hover:bg-white transition-all duration-300">
                               <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500", res.color)}>
                                  <res.icon className="w-8 h-8" />
                               </div>
                               <div className="text-center">
                                  <p className="text-xs font-black text-outline uppercase tracking-widest mb-1">{res.label}</p>
                                  <p className="text-2xl font-black text-on-surface">
                                    {res.count} <span className="text-[10px] text-outline font-bold uppercase ml-1">{res.label === '图片' ? '张' : '个'}</span>
                                  </p>
                               </div>
                            </div>
                          ))}
                       </div>
                    </section>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar - Catalog */}
          <div className="lg:col-span-4 sticky top-24">
             <div className="bg-white rounded-[2.5rem] p-8 border border-outline-variant/50 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-2">
                   <h3 className="text-xl font-bold flex items-center gap-3">
                      <BookOpen className="w-6 h-6 text-primary" /> 目录
                   </h3>
                </div>
                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                   {catalog.map(item => (
                      <div key={item.id} className="space-y-2">
                         <div 
                           onClick={() => !item.locked && navigate(`${basePath}/reader/${textbook.id}`)}
                           className={cn(
                            "flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer",
                            item.locked ? "text-outline bg-surface-container-lowest opacity-60 pointer-events-none" : "text-on-surface hover:bg-surface-container"
                          )}
                         >
                            <div className="flex items-center gap-3 font-bold text-sm">
                               {item.locked && <Lock className="w-3.5 h-3.5" />}
                               <span>{item.title}</span>
                            </div>
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-black text-outline">{item.count || (item.children ? '' : '')}</span>
                               <ChevronRight className={cn("w-4 h-4 text-outline transition-transform", item.isOpen ? "rotate-90" : "")} />
                            </div>
                         </div>
                         
                         {item.isOpen && item.children && (
                           <div className="pl-6 space-y-1">
                              {item.children.map((child, idx) => (
                                <div 
                                  key={idx} 
                                  onClick={() => navigate(`${basePath}/reader/${textbook.id}`)}
                                  className="p-3 text-xs font-medium text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between group cursor-pointer"
                                >
                                  <span>{child.title}</span>
                                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                              ))}
                           </div>
                         )}
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* Floating AI Helper */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-2xl bg-white shadow-2xl flex items-center justify-center group overflow-hidden border border-outline-variant/30"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
        <div className="relative group-hover:scale-110 transition-transform duration-500">
          <img src="https://img.icons8.com/clouds/100/bot.png" className="w-12 h-12" alt="AI" />
        </div>
        <div className="absolute -top-1 -right-1 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-bl-lg">HI</div>
      </motion.button>
    </div>
  );
}
