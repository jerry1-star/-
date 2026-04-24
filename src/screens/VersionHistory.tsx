import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_TEXTBOOKS, MOCK_VERSIONS } from '../constants';
import { 
  ArrowLeft, 
  Plus, 
  History, 
  RotateCcw, 
  Globe, 
  User, 
  Calendar, 
  ChevronRight,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function VersionHistory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const textbook = MOCK_TEXTBOOKS.find(t => t.id === id);
  const [showRollbackConfirm, setShowRollbackConfirm] = useState(false);

  if (!textbook) return <div>教材不存在</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/teacher/textbook/${id}`)}
            className="p-3 hover:bg-surface-container rounded-full text-on-surface-variant transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-on-surface tracking-tight">版本管理</h1>
            <p className="text-on-surface-variant mt-1 text-sm font-medium">《{textbook.title}》的版本历史、快照回滚与发布记录。</p>
          </div>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:opacity-90 transition-all">
          <Plus className="w-4 h-4" /> 创建新版本快照
        </button>
      </div>

      <div className="bg-white border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">版本号</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">变更说明</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">修订人</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">时间</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">状态</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/30">
            {MOCK_VERSIONS.map(version => (
              <tr key={version.id} className="hover:bg-surface-container-lowest transition-all group">
                <td className="px-8 py-6">
                  <div className="text-lg font-black text-primary flex items-center gap-2 font-mono">
                    {version.versionNo}
                    {version.isCurrent && <span className="bg-primary/10 text-primary text-[8px] px-1.5 py-0.5 rounded uppercase font-black tracking-widest border border-primary/20">当前</span>}
                  </div>
                </td>
                <td className="px-8 py-6 max-w-xs">
                  <p className="text-xs text-on-surface-variant leading-relaxed">{version.notes}</p>
                </td>
                <td className="px-8 py-6 text-sm font-bold text-on-surface">{version.author}</td>
                <td className="px-8 py-6">
                  <div className="text-xs text-on-surface font-mono">{version.date}</div>
                  <div className="text-[10px] text-outline font-medium mt-0.5">{version.time}</div>
                </td>
                <td className="px-8 py-6">
                   <div className={cn(
                     "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                     version.publishedAt ? "bg-tertiary-container text-tertiary" : "bg-surface-container text-outline border border-outline-variant"
                   )}>
                      {version.publishedAt ? <Globe className="w-3 h-3" /> : <History className="w-3 h-3" />}
                      {version.publishedAt ? '已发布' : '快照'}
                   </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2 px-2">
                    {!version.isCurrent && (
                      <button 
                        onClick={() => setShowRollbackConfirm(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-surface border border-outline-variant rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-error/5 hover:text-error hover:border-error/20 transition-all"
                      >
                         <RotateCcw className="w-3.5 h-3.5" /> 回滚
                      </button>
                    )}
                    <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all">
                       <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-secondary/5 border-l-4 border-secondary p-8 rounded-r-[2rem] flex gap-6 shadow-sm">
        <ShieldCheck className="w-8 h-8 text-secondary shrink-0" />
        <div className="space-y-4">
           <h3 className="text-lg font-bold">版本更新策略明示</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                { title: '全量同步', desc: '新版本发布后，所有关联班级的学生端将自动同步最新内容。' },
                { title: '无损切换', desc: '学生正在阅读时不会强制中断，下次重新打开将加载新版本。' },
                { title: '下线管理', desc: '下线后的教材对学生不可见，并保留所有历史学习轨迹。' },
                { title: '归档策略', desc: '归档版本将作为历史资产封存，仅管理员和作者可查阅。' }
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                   <h4 className="text-xs font-black text-on-surface uppercase tracking-widest">{item.title}</h4>
                   <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Rollback Confirmation Modal */}
      {showRollbackConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 backdrop-blur-md bg-black/40">
           <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl border border-white/20 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-error/10 text-error rounded-3xl flex items-center justify-center mb-6">
                 <AlertTriangle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black mb-4">确认回滚版本？</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
                 此操作将<span className="text-error font-bold">覆盖当前正在编写的内容</span>，并将其重置为所选版本的快照。此操作不可撤销，建议先保存当前快照。
              </p>
              <div className="flex gap-4">
                 <button 
                   onClick={() => setShowRollbackConfirm(false)}
                   className="flex-1 py-4 bg-surface-container text-on-surface-variant font-black uppercase tracking-widest rounded-2xl hover:bg-surface-container-high transition-all"
                 >
                   取消
                 </button>
                 <button 
                   onClick={() => setShowRollbackConfirm(false)}
                   className="flex-1 py-4 bg-error text-white font-black uppercase tracking-widest rounded-2xl shadow-lg hover:opacity-90 transition-all"
                 >
                   确认回滚
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
