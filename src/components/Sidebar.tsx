import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  School, 
  BookOpen, 
  Library, 
  Settings, 
  UserCircle, 
  HelpCircle,
  Sparkles,
  History,
  BarChart3,
  BookMarked,
  FileStack,
  Database,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  role: 'teacher' | 'student' | 'admin';
}

export default function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const teacherLinks = [
    { name: '数字教材', path: '/teacher/library', icon: School },
    { name: '教材编写', path: '/teacher/workspace', icon: LayoutDashboard },
    { name: '资源管理', path: '/teacher/resources', icon: FileStack },
    { name: '题库管理', path: '/teacher/questions', icon: Database },
    { name: '学习数据', path: '/teacher/data', icon: BarChart3 },
    { name: 'AI 赋能中心', path: '/teacher/ai-center', icon: Sparkles },
  ];

  const studentLinks = [
    { name: '数字教材', path: '/student/library', icon: School },
    { name: '我的学习', path: '/student/my-learning', icon: Library },
    { name: '学习数据', path: '/student/data', icon: BarChart3 },
  ];

  const adminLinks = [
    { name: '系统概览', path: '/admin', icon: ShieldCheck },
  ];

  const getLinks = () => {
    switch(role) {
      case 'admin': return adminLinks;
      case 'student': return studentLinks;
      default: return teacherLinks;
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 h-screen border-r border-outline-variant bg-surface flex flex-col fixed left-0 top-0 z-40 transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">B</div>
        <div>
          <h2 className="text-xl font-bold text-primary tracking-tight">BoTrix BEM</h2>
          <p className="text-[10px] text-outline uppercase font-semibold tracking-wider">Digital Textbook</p>
        </div>
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
              isActive 
                ? "bg-primary/10 text-primary border-l-4 border-primary" 
                : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
            )}
          >
            <link.icon className={cn("w-5 h-5", location.pathname === link.path ? "text-primary" : "text-outline group-hover:text-primary")} />
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-outline-variant">
        <div className="space-y-1">
          <NavLink to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all">
            <UserCircle className="w-5 h-5 text-outline" />
            个人中心
          </NavLink>
          <NavLink to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all">
            <Settings className="w-5 h-5 text-outline" />
            系统设置
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
