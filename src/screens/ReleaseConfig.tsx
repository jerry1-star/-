import React, { useState } from 'react';
import { 
  Globe, 
  Lock, 
  Users, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  Info,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useParams, Link } from 'react-router-dom';

export default function ReleaseConfig() {
  const { id } = useParams();
  const [access, setAccess] = useState('public');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4 justify-between">
        <div>
          <h1 className="text-3xl font-bold">发布设置</h1>
          <p className="text-on-surface-variant mt-2">配置教材的可见范围、发布范围以及权限规则。</p>
        </div>
        <button className="bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:opacity-90">确认并发布</button>
      </div>

      <div className="space-y-6">
        <section className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">可见范围</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              onClick={() => setAccess('public')}
              className={cn(
                "p-6 rounded-2xl border-2 transition-all cursor-pointer flex gap-4",
                access === 'public' ? "border-primary bg-primary/[0.02]" : "border-outline-variant hover:border-primary/50"
              )}
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", access === 'public' ? "bg-primary text-white" : "bg-surface-container text-outline")}>
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1">公开访问</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">全校师生均可通过链接或搜索直接访问该教材。</p>
              </div>
            </div>

            <div 
              onClick={() => setAccess('private')}
              className={cn(
                "p-6 rounded-2xl border-2 transition-all cursor-pointer flex gap-4",
                access === 'private' ? "border-primary bg-primary/[0.02]" : "border-outline-variant hover:border-primary/50"
              )}
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", access === 'private' ? "bg-primary text-white" : "bg-surface-container text-outline")}>
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1">限定访问</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">仅限指定班级、组织或通过邀请码访问。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
            <Users className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">授权班级</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-surface-container rounded-xl border border-outline-variant">
              <Search className="w-4 h-4 text-outline ml-2" />
              <input type="text" placeholder="搜索并添加班级..." className="bg-transparent border-none focus:ring-0 text-sm ml-4 flex-1" />
            </div>

            <div className="flex flex-wrap gap-2">
              {['2023级 计科1班', '2023级 计科2班', '传媒学院 实训组'].map(cls => (
                <div key={cls} className="bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-lg flex items-center gap-2 text-xs font-bold">
                  {cls} <button className="hover:text-error transition-all ml-1">×</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm space-y-6">
           <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">版权与防盗设置</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
               <div>
                  <p className="font-bold text-sm">启用防截屏水印</p>
                  <p className="text-xs text-on-surface-variant">在学生端阅读时显示包含姓名的动态水印。</p>
               </div>
               <div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                  <div className="absolute right-1 top-1 bottom-1 w-4 bg-white rounded-full" />
               </div>
            </div>
            <div className="flex items-center justify-between">
               <div>
                  <p className="font-bold text-sm">禁止资源导出</p>
                  <p className="text-xs text-on-surface-variant">锁定教材内的视频和PDF文件，禁止学生下载。</p>
               </div>
               <div className="w-12 h-6 bg-surface-container-highest rounded-full relative p-1 cursor-pointer">
                  <div className="absolute left-1 top-1 bottom-1 w-4 bg-white rounded-full shadow-sm" />
               </div>
            </div>
          </div>
        </section>

        <div className="bg-secondary/5 border-l-4 border-secondary p-6 rounded-r-2xl flex gap-4">
          <Info className="w-6 h-6 text-secondary shrink-0" />
          <p className="text-sm text-on-surface-variant leading-relaxed">
            <span className="font-bold block text-on-surface mb-1">发布提示</span>
            点击发布后，系统将自动通知所选班级的学生。您也可以在“版本管理”中随时撤回或更新版本。
          </p>
        </div>
      </div>
    </div>
  );
}
