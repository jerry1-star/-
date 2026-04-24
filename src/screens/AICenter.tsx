import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Sparkles, 
  FileText, 
  Layout, 
  PenTool, 
  Search, 
  Cpu, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  RefreshCw,
  Library
} from 'lucide-react';
import { cn } from '../lib/utils';
import { generateContent } from '../services/geminiService';

export default function AICenter() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const tools = [
    { id: 'outline', title: '大纲生成', desc: '根据主题自动构建专业教材大纲', icon: Layout, color: 'text-primary' },
    { id: 'summary', title: '智能摘要', desc: '提炼章节核心知识点与学习目标', icon: FileText, color: 'text-secondary' },
    { id: 'quiz', title: '试题推荐', desc: '基于内容自动生成多维测试题', icon: CheckCircle2, color: 'text-tertiary' },
    { id: 'rewrite', title: '文案润色', desc: '优化专业表述，提升可读性', icon: PenTool, color: 'text-orange-500' },
  ];

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    const res = await generateContent(`As a textbook writing assistant, please ${selectedTool === 'outline' ? 'create a detailed chapter outline' : 'process this content'}: ${prompt}`);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-secondary" /> AI 赋能中心
        </h1>
        <p className="text-on-surface-variant mt-2 text-lg">
          利用先进 AI 技术，显著提升教材编写效率与互动质量。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map(tool => (
          <div 
            key={tool.id} 
            onClick={() => { setSelectedTool(tool.id); setResult(''); setPrompt(''); }}
            className={cn(
              "bg-white border rounded-3xl p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center",
              selectedTool === tool.id ? "border-primary ring-4 ring-primary/10 shadow-lg scale-105" : "border-outline-variant"
            )}
          >
            <div className={cn("w-16 h-16 rounded-2xl bg-surface-container flex items-center justify-center mb-6", tool.color)}>
              <tool.icon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold mb-2">{tool.title}</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">{tool.desc}</p>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selectedTool && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">配置任务</h3>
                <span className="bg-surface-container px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-outline">
                  {tools.find(t => t.id === selectedTool)?.title}
                </span>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-outline">输入主题或原始内容</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="请输入您的需求..."
                  className="w-full h-40 bg-surface-container-low border border-outline-variant rounded-2xl p-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading || !prompt}
                className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 disabled:opacity-50 transition-all shadow-md group"
              >
                {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 group-hover:scale-125 transition-all" />}
                {loading ? '正在生成中...' : '开始 AI 创作'}
              </button>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant border-dashed rounded-3xl p-8 relative min-h-[400px] flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                 <span className="text-[10px] font-bold uppercase tracking-widest text-outline">生成结果</span>
              </div>
              
              {result ? (
                <div className="flex-1 text-sm leading-relaxed text-on-surface-variant whitespace-pre-wrap font-lexend">
                  {result}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 opacity-30 px-12">
                   <Library className="w-16 h-16 text-outline" />
                   <p className="text-sm font-medium">结果将在这里实时显示。<br/>请在左侧输入内容并点击“开始创作”。</p>
                </div>
              )}
              
              {result && (
                <div className="mt-8 flex gap-3 pt-6 border-t border-outline-variant/30">
                  <button className="flex-1 py-3 bg-surface-container text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container-high transition-all">应用到教材</button>
                  <button className="flex-1 py-3 border border-outline-variant text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container transition-all">复制全文</button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
