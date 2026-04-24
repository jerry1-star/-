import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Timer, 
  Users, 
  MessageSquare, 
  AlertCircle, 
  Lightbulb,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';
import { cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

const chartData = [
  { name: '第一章', rate: 85, time: 60 },
  { name: '第二章', rate: 70, time: 80 },
  { name: '第三章', rate: 92, time: 40 },
  { name: '第四章', rate: 50, time: 90 },
  { name: '第五章', rate: 30, time: 50 },
];

export default function DataAnalysis() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">学习数据分析</h1>
          <p className="text-on-surface-variant mt-2 flex items-center gap-2">
            <span className="text-primary font-bold">《高级程序设计 (C++)》</span>
            <span className="text-outline">|</span> 
            计算机科学与技术 2023级 1班
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 hover:border-primary transition-all cursor-pointer">
            <Calendar className="w-4 h-4 text-outline" />
            <span className="text-sm font-medium">最近 30 天</span>
          </div>
          <button className="bg-white border border-outline-variant rounded-xl px-6 py-2 text-sm font-bold hover:bg-surface-container transition-all">导出报告</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm hover:translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-bold text-on-surface-variant">人均学习时长</span>
            <div className="p-2 bg-primary/10 rounded-xl text-primary"><Timer className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">42.5</span>
            <span className="text-sm text-on-surface-variant font-bold uppercase tracking-wider">Hours</span>
          </div>
          <div className="mt-3 flex items-center gap-1 text-tertiary text-xs font-bold">
            <TrendingUp className="w-3 h-3" /> +12% 较上周
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm hover:translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-bold text-on-surface-variant">班级活跃人数</span>
            <div className="p-2 bg-primary/10 rounded-xl text-primary"><Users className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">38</span>
            <span className="text-sm text-on-surface-variant font-bold uppercase tracking-wider">/ 40人</span>
          </div>
          <div className="mt-3 text-on-surface-variant text-xs font-bold uppercase tracking-wider">当前在线 12 人</div>
        </div>

        <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm hover:translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm font-bold text-on-surface-variant">互动参与率</span>
            <div className="p-2 bg-primary/10 rounded-xl text-primary"><MessageSquare className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">86</span>
            <span className="text-sm text-on-surface-variant font-bold uppercase tracking-wider">%</span>
          </div>
          <div className="mt-3 flex items-center gap-1 text-error text-xs font-bold">
            <TrendingDown className="w-3 h-3" /> -3% 较上周
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm flex flex-col h-[480px]">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center">
            <h3 className="text-lg font-bold">章节完读率与平均耗时</h3>
          </div>
          <div className="flex-1 p-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#0057c2', opacity: 0.05 }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend iconType="circle" />
                <Bar name="完读率 (%)" dataKey="rate" fill="#0057c2" radius={[4, 4, 0, 0]} />
                <Bar name="耗时 (分)" dataKey="time" fill="#7431d3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 bg-secondary/[0.02] border-l-4 border-secondary border-y border-r border-outline-variant rounded-r-2xl p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
            <TrendingUp className="w-8 h-8 text-secondary" />
            <h3 className="text-2xl font-bold text-on-surface">AI 学情洞察</h3>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-error">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">难点预警</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">第四章“多态与虚函数”完读率骤降至50%，且练习错误率达45%。建议加强课后辅导。</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-tertiary">
                <Lightbulb className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">干预建议</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">检测到3名学生（李雷、韩梅梅等）学习时长过低，系统已准备提醒建议。</p>
              <button className="text-secondary text-xs font-bold flex items-center gap-2 hover:underline">
                查看建议报告 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
         <div className="p-6 border-b border-outline-variant flex justify-between items-center">
            <h3 className="text-lg font-bold">学生个体学习进度</h3>
            <div className="flex bg-surface-container rounded-lg p-1">
              {['全部', '需关注', '优秀'].map(tab => (
                <button key={tab} className={cn("px-4 py-1.5 rounded-md text-xs font-bold transition-all", tab === '全部' ? "bg-white shadow-sm text-primary" : "text-outline hover:text-on-surface")}>
                  {tab}
                </button>
              ))}
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container/50 text-[10px] font-bold uppercase tracking-[0.2em] text-outline border-b border-outline-variant">
                  <th className="px-8 py-4">姓名/学号</th>
                  <th className="px-8 py-4">综合进度</th>
                  <th className="px-8 py-4">累计时长</th>
                  <th className="px-8 py-4">练习正确率</th>
                  <th className="px-8 py-4">最近活跃</th>
                  <th className="px-8 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {MOCK_STUDENTS.map(student => (
                  <tr key={student.id} className={cn("hover:bg-surface-container/20 transition-all", student.status === 'warning' && "bg-error/[0.02]")}>
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                          {student.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">{student.name}</p>
                          <p className="text-[10px] text-outline">{student.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-surface-container rounded-full overflow-hidden">
                          <div className={cn("h-full", student.status === 'warning' ? "bg-error" : "bg-primary")} style={{ width: `${student.progress}%` }} />
                        </div>
                        <span className={cn("text-xs font-bold", student.status === 'warning' ? "text-error" : "text-on-surface")}>{student.progress}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-xs font-medium">{student.duration}</td>
                    <td className="px-8 py-4 text-xs font-medium">{student.accuracy}</td>
                    <td className="px-8 py-4 text-[10px] font-bold text-outline uppercase">{student.lastActive}</td>
                    <td className="px-8 py-4 text-right">
                      <button className="text-primary text-xs font-bold hover:underline">详情</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
