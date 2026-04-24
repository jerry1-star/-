import React from 'react';
import { MOCK_TEXTBOOKS } from '../constants';
import { BookOpen, TrendingUp, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const isTeacherPath = location.pathname.startsWith('/teacher');
  const basePath = isTeacherPath ? '/teacher' : '/student';

  const learningTextbooks = MOCK_TEXTBOOKS.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
      <div className="xl:col-span-9 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">继续学习</h2>
            <p className="text-on-surface-variant mt-2">探索知识，掌握未来。你还有 3 本教材正在学习中。</p>
          </div>
          <button 
            onClick={() => navigate(`${basePath}/library`)}
            className="text-primary font-bold flex items-center gap-2 hover:underline"
          >
            全部教材 <BookOpen className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningTextbooks.map(textbook => (
            <div 
              key={textbook.id} 
              onClick={() => navigate(`${basePath}/textbook/${textbook.id}`)}
              className="bg-white rounded-2xl border border-outline-variant overflow-hidden group hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img src={textbook.cover} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="cover" />
                {textbook.id === '1' && (
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-lg border border-outline-variant flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-tertiary" />
                    <span className="text-[10px] font-bold">活跃</span>
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold line-clamp-1 mb-2 group-hover:text-primary transition-colors">《{textbook.title}》</h3>
                <p className="text-xs text-on-surface-variant flex items-center gap-2 mb-6">
                  <Clock className="w-4 h-4" /> 最后学习: {textbook.updateTime}
                </p>
                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-1 text-xs font-bold font-lexend">
                    <span>进度</span>
                    <span className="text-primary">{(Math.random() * 80 + 10).toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '45%' }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="xl:col-span-3 space-y-8">
        <div className="bg-white rounded-2xl border border-outline-variant p-8 text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-6">
            <BookOpen className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-2">干得漂亮，同学！</h3>
          <p className="text-sm text-on-surface-variant mb-6">本周你已经超过了 85% 的活跃用户，继续保持学习的节奏。</p>
          <button className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:opacity-90">查看学习报告</button>
        </div>

        <div className="bg-white rounded-2xl border border-outline-variant p-6 space-y-6">
          <h4 className="text-lg font-bold border-b border-outline-variant pb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-secondary" /> 学前概览
          </h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center text-secondary"><Clock className="w-4 h-4" /></div>
                <span className="text-sm font-medium">累计时长</span>
              </div>
              <span className="text-xl font-bold">128<span className="text-xs ml-1">h</span></span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-tertiary/10 flex items-center justify-center text-tertiary"><CheckCircle2 className="w-4 h-4" /></div>
                <span className="text-sm font-medium">完成章节</span>
              </div>
              <span className="text-xl font-bold">42<span className="text-xs ml-1">章</span></span>
            </div>
          </div>
        </div>

        <div className="bg-secondary/[0.03] border-l-4 border-secondary rounded-r-2xl border border-outline-variant p-6 flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-secondary shrink-0 mt-1" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold">AI 学习助手</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">基于你的电子商务学习进度，我们为你生成了一份专属的知识点分析。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
