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
  Tag
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Question {
  id: string;
  title: string;
  type: 'single' | 'multiple' | 'boolean' | 'fill' | 'short';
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
];

export default function QuestionBank() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const typeMap = {
    all: { label: '全部题型', icon: FileQuestion },
    single: { label: '单选题', icon: CheckCircle2, color: 'text-blue-500' },
    multiple: { label: '多选题', icon: ListTodo, color: 'text-purple-500' },
    boolean: { label: '判断题', icon: HelpCircle, color: 'text-orange-500' },
    fill: { label: '填空题', icon: Type, color: 'text-green-500' },
    short: { label: '简答题', icon: Edit3, color: 'text-red-500' },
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
           <button className="bg-surface border border-outline-variant text-on-surface px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-surface-container transition-all">
              <Plus className="w-4 h-4" /> 批量导入
           </button>
           <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90 shadow-md transition-all">
              <Plus className="w-4 h-4" /> 新建习题
           </button>
        </div>
      </div>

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
