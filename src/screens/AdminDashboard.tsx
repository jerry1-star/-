import React from 'react';
import { 
  Users, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  Activity, 
  Settings,
  MoreHorizontal,
  Mail,
  UserPlus
} from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { label: '总用户数', value: '12,840', change: '+15%', icon: Users, color: 'text-blue-500' },
    { label: '活跃教材', value: '456', change: '+8%', icon: BookOpen, color: 'text-green-500' },
    { label: '系统安全', value: '100%', change: 'Normal', icon: ShieldCheck, color: 'text-tertiary' },
    { label: '本日请求', value: '1.2M', change: '+22%', icon: Activity, color: 'text-secondary' },
  ];

  return (
    <div className="space-y-8 p-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">系统管理后台</h1>
          <p className="text-on-surface-variant mt-1">全局管理账号信息、教材权限及系统运行状态。</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg">
          <UserPlus className="w-5 h-5" /> 新增管理员
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white border border-outline-variant rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-center mb-4">
              <div className={`p-3 rounded-2xl bg-surface-container ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-outline">{s.change}</span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant">{s.label}</p>
            <h3 className="text-3xl font-black mt-1">{s.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 bg-white border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center">
            <h3 className="text-lg font-bold">账号审核队列</h3>
            <button className="text-primary text-xs font-bold hover:underline">查看全部</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-surface-container/30 text-[10px] font-black uppercase tracking-widest text-outline border-b border-outline-variant">
              <tr>
                <th className="px-6 py-4">申请人</th>
                <th className="px-6 py-4">角色</th>
                <th className="px-6 py-4">所属机构</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {[
                { name: '王教师', role: '教师', org: '传媒大学', status: '待审核' },
                { name: '张管理员', role: '子管理员', org: '计算机系', status: '已通过' },
                { name: '李学生', role: '学生', org: '文学院', status: '待审核' },
              ].map((user, i) => (
                <tr key={i} className="hover:bg-surface-container/20 transition-all">
                  <td className="px-6 py-4 font-bold text-sm">{user.name}</td>
                  <td className="px-6 py-4 text-xs font-medium">{user.role}</td>
                  <td className="px-6 py-4 text-xs text-on-surface-variant">{user.org}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold ${user.status === '待审核' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary text-xs font-bold px-3 py-1 hover:bg-primary/5 rounded-lg">通过</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="xl:col-span-4 bg-white border border-outline-variant rounded-3xl p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-bold">系统通知</h3>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 hover:bg-surface-container rounded-2xl cursor-pointer transition-all">
               <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0"><Activity className="w-5 h-5" /></div>
               <div>
                 <p className="text-sm font-bold">服务器负载警告</p>
                 <p className="text-xs text-on-surface-variant line-clamp-1">节点 A02 当前负载超过 85%...</p>
               </div>
            </div>
            <div className="flex gap-4 p-4 hover:bg-surface-container rounded-2xl cursor-pointer transition-all">
               <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><Mail className="w-5 h-5" /></div>
               <div>
                 <p className="text-sm font-bold">新功能发布通知</p>
                 <p className="text-xs text-on-surface-variant line-clamp-1">AI 辅助排版引擎 V2.0 已上线...</p>
               </div>
            </div>
          </div>
          <button className="w-full py-3 border border-outline-variant rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-surface-container transition-all">
             <Settings className="w-4 h-4" /> 进入系统偏好设置
          </button>
        </div>
      </div>
    </div>
  );
}
