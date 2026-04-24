import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Copy,
  CheckCircle2,
  ListTodo,
  HelpCircle,
  Type,
  FileQuestion,
  Tag,
  MonitorPlay,
  X,
  Upload,
  ChevronRight,
  Brain
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Question {
  id: string;
  title: string;
  type: 'single' | 'multiple' | 'boolean' | 'fill' | 'short' | 'practical';
  difficulty: 'easy' | 'medium' | 'hard';
  updatedAt: string;
  tags: string[];
}

const MOCK_QUESTIONS: Question[] = [
  { id: '1', title: '短视频运营中，决定视频能否被算法重点推荐的最核心指标是？', type: 'single', difficulty: 'easy', updatedAt: '2024-03-21', tags: ['逻辑', '算法'] },
  { id: '2', title: '以下哪些属于提高直播间完播率的策略？', type: 'multiple', difficulty: 'medium', updatedAt: '2024-03-20', tags: ['直播', '运营'] },
  { id: '3', title: '流量池算法是不具有阶梯性特征的。', type: 'boolean', difficulty: 'easy', updatedAt: '2024-03-19', tags: ['算法', '理论'] },
  { id: '4', title: '短视频黄金前三秒的核心作用是______。', type: 'fill', difficulty: 'medium', updatedAt: '2024-03-18', tags: ['基础', '心理'] },
  { id: '5', title: '简述如何通过账号人格化打造高粘性粉丝群体。', type: 'short', difficulty: 'hard', updatedAt: '2024-03-15', tags: ['策略', '品牌'] },
  { id: '6', title: '实操：在 15 分钟内完成一段 15 秒钟的短视频剪辑，并为其添加转场与配乐。', type: 'practical', difficulty: 'medium', updatedAt: '2024-03-22', tags: ['实训', '剪辑'] },
];

export default function QuestionBank() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showImportModal, setShowImportModal] = useState(false);
  const [showNewQuestionModal, setShowNewQuestionModal] = useState(false);
  const [newQuestionType, setNewQuestionType] = useState<'single' | 'multiple' | 'boolean' | 'fill' | 'short' | 'practical'>('single');

  const typeMap = {
    all: { label: '全部题型', icon: FileQuestion },
    single: { label: '单选题', icon: CheckCircle2, color: 'text-blue-500' },
    multiple: { label: '多选题', icon: ListTodo, color: 'text-purple-500' },
    boolean: { label: '判断题', icon: HelpCircle, color: 'text-orange-500' },
    fill: { label: '填空题', icon: Type, color: 'text-green-500' },
    short: { label: '简答题', icon: Edit3, color: 'text-red-500' },
    practical: { label: '实训题', icon: MonitorPlay, color: 'text-indigo-500' },
  };

  const difficultyColors = {
    easy: 'text-green-500 bg-green-500/10',
    medium: 'text-orange-500 bg-orange-500/10',
    hard: 'text-red-500 bg-red-500/10',
  };

  const filteredQuestions = MOCK_QUESTIONS.filter(q => {
    if (filter !== 'all' && q.type !== filter) return false;
    if (search && !q.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight leading-tight">题库管理</h1>
          <p className="text-on-surface-variant mt-2">集中化管理各学科试题，支持 AI 辅助命题与多端同步应用。</p>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => setShowImportModal(true)}
             className="bg-surface border border-outline-variant text-on-surface px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-surface-container transition-all"
           >
              <Plus className="w-4 h-4" /> 批量导入
           </button>
           <button 
             onClick={() => setShowNewQuestionModal(true)}
             className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90 shadow-md transition-all"
           >
              <Plus className="w-4 h-4" /> 新建习题
           </button>
        </div>
      </div>

      <AnimatePresence>
        {showImportModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowImportModal(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[99]" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-[32px] shadow-2xl z-[100] overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-on-surface">批量导入习题</h2>
                    <p className="text-on-surface-variant text-sm mt-1">支持 Excel、Word 或 PDF 文档智能解析导入</p>
                  </div>
                  <button 
                    onClick={() => setShowImportModal(false)}
                    className="p-2 hover:bg-surface-container rounded-full transition-all"
                  >
                    <X className="w-6 h-6 text-outline" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-outline-variant rounded-3xl p-12 flex flex-col items-center justify-center gap-4 bg-surface-container-lowest hover:border-primary transition-all cursor-pointer group">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-on-surface text-lg">点击或拖拽文件到此处</p>
                      <p className="text-sm text-on-surface-variant mt-1">支持格式：.xlsx, .doc, .docx, .pdf (最大 10MB)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex flex-col gap-3 p-5 rounded-2xl border border-outline-variant hover:border-primary hover:bg-primary/5 transition-all text-left">
                      <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center">
                        <FileQuestion className="w-5 h-5 text-on-surface-variant" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">下载模板</p>
                        <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">下载标准数据录入模板</p>
                      </div>
                    </button>
                    <button className="flex flex-col gap-3 p-5 rounded-2xl border border-outline-variant hover:border-primary hover:bg-primary/5 transition-all text-left group">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">AI 智能解析</p>
                        <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">识别手写或非标准文档</p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 mt-10">
                  <button 
                    onClick={() => setShowImportModal(false)}
                    className="flex-1 py-4 px-6 rounded-2xl border border-outline-variant font-bold text-on-surface hover:bg-surface-container transition-all"
                  >
                    取消
                  </button>
                  <button className="flex-1 py-4 px-6 rounded-2xl bg-primary text-white font-bold hover:opacity-90 transition-all">
                    开始上传
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {showNewQuestionModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewQuestionModal(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[99]" 
            />
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-[100] flex flex-col"
            >
              <div className="p-8 border-b border-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-on-surface">新建习题</h2>
                    <p className="text-on-surface-variant text-sm font-medium">创建单个试题并设置相关参数</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowNewQuestionModal(false)}
                  className="p-2 hover:bg-surface-container rounded-full transition-all"
                >
                  <X className="w-6 h-6 text-outline" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                {/* Type Selection */}
                <section className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-widest text-outline">试题类型</label>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(typeMap).filter(([k]) => k !== 'all').map(([key, config]) => (
                      <button
                        key={key}
                        onClick={() => setNewQuestionType(key as any)}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2",
                          newQuestionType === key 
                            ? "border-primary bg-primary/5 ring-1 ring-primary" 
                            : "border-outline-variant hover:border-primary/50"
                        )}
                      >
                        <config.icon className={cn("w-6 h-6", newQuestionType === key ? "text-primary" : "text-outline")} />
                        <span className={cn("text-xs font-bold", newQuestionType === key ? "text-primary" : "text-on-surface-variant")}>
                          {config.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Question Info */}
                <section className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline">习题题干</label>
                    <textarea 
                      placeholder="在此输入习题详细内容..."
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-3xl p-6 min-h-[160px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-outline">难度分级</label>
                      <select className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-primary">
                        <option value="easy">简单 (Easy)</option>
                        <option value="medium">中等 (Medium)</option>
                        <option value="hard">困难 (Hard)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-outline">知识标签</label>
                      <input 
                        type="text" 
                        placeholder="输入标签按回车添加..."
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </section>

                <section className="p-8 rounded-[32px] bg-indigo-50 border border-indigo-100 flex items-center gap-6 relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-200/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="w-16 h-16 rounded-[20px] bg-white shadow-xl flex items-center justify-center shrink-0">
                    <Brain className="w-8 h-8 text-indigo-600 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-indigo-900">试试 AI 辅助出题？</h4>
                    <p className="text-sm text-indigo-700/80 mt-1 leading-relaxed">基于当前数字教材内容，由大模型为您一键生成高质量、针对性强的专业考题。</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-indigo-400 ml-auto shrink-0" />
                </section>
              </div>

              <div className="p-8 border-t border-outline-variant bg-surface-container-lowest flex gap-4">
                <button 
                  onClick={() => setShowNewQuestionModal(false)}
                  className="px-8 py-4 rounded-2xl border border-outline-variant font-bold text-on-surface hover:bg-surface-container transition-all"
                >
                  取消
                </button>
                <button className="flex-1 py-4 rounded-2xl bg-primary text-white font-bold hover:opacity-90 shadow-xl shadow-primary/20 transition-all">
                  确认创建习题
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="bg-white border border-outline-variant rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
         <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {Object.entries(typeMap).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap",
                  filter === key ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container"
                )}
              >
                <config.icon className={cn("w-4 h-4", filter === key ? "text-primary" : "text-outline")} />
                {config.label}
              </button>
            ))}
         </div>
         <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              type="text" 
              placeholder="搜索试题关键字..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-all text-sm"
            />
         </div>
      </div>

      <div className="space-y-4">
        {filteredQuestions.map(q => {
          const Icon = typeMap[q.type].icon;
          return (
            <div key={q.id} className="bg-white border border-outline-variant rounded-2xl p-6 hover:shadow-lg transition-all group flex items-start gap-6 relative">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0", typeMap[q.type].color, "bg-surface-container")}>
                <Icon className="w-6 h-6" />
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                   <span className={cn("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border border-current", difficultyColors[q.difficulty])}>
                      {q.difficulty === 'easy' ? '简单' : q.difficulty === 'medium' ? '中等' : '困难'}
                   </span>
                   <div className="flex items-center gap-1 text-[10px] font-bold text-outline uppercase tracking-widest">
                      <Tag className="w-3 h-3" />
                      {q.tags.join(' · ')}
                   </div>
                </div>
                
                <h3 className="text-lg font-bold text-on-surface leading-snug group-hover:text-primary transition-colors pr-20">
                  {q.title}
                </h3>
                
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30 text-[10px] font-bold text-outline uppercase tracking-widest">
                   <span>最后更新: {q.updatedAt}</span>
                   <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1.5 hover:text-primary transition-all"><Edit3 className="w-3.5 h-3.5" /> 编辑</button>
                      <button className="flex items-center gap-1.5 hover:text-primary transition-all"><Copy className="w-3.5 h-3.5" /> 复用</button>
                      <button className="flex items-center gap-1.5 hover:text-error transition-all"><Trash2 className="w-3.5 h-3.5" /> 删除</button>
                   </div>
                </div>
              </div>
              
              <button className="absolute right-6 top-6 p-2 hover:bg-surface-container rounded-xl transition-all">
                <MoreVertical className="w-5 h-5 text-outline" />
              </button>
            </div>
          );
        })}

        {filteredQuestions.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center opacity-30 gap-4">
             <FileQuestion className="w-16 h-16" />
             <p className="text-lg font-bold">没有找到相关的习题</p>
          </div>
        )}
      </div>
    </div>
  );
}
