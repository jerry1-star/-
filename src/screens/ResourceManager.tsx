import React, { useState } from 'react';
import { 
  FileText, 
  Film, 
  Image as ImageIcon, 
  FileSpreadsheet, 
  Presentation, 
  Upload, 
  Search, 
  MoreVertical, 
  Download, 
  Trash2, 
  FolderPlus,
  Filter,
  File
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Resource {
  id: string;
  name: string;
  type: 'doc' | 'sheet' | 'ppt' | 'image' | 'video' | 'other';
  size: string;
  updatedAt: string;
  author: string;
}

const MOCK_RESOURCES: Resource[] = [
  { id: '1', name: '2024短视频运营教学大纲.pdf', type: 'doc', size: '2.4 MB', updatedAt: '2024-03-20', author: '李老师' },
  { id: '2', name: '学前调研报表.xlsx', type: 'sheet', size: '1.1 MB', updatedAt: '2024-03-18', author: '系统' },
  { id: '3', name: '核心算法演示课件.pptx', type: 'ppt', size: '15.6 MB', updatedAt: '2024-03-15', author: '教研组' },
  { id: '4', name: '封面设计初稿.jpg', type: 'image', size: '4.8 MB', updatedAt: '2024-03-10', author: '设计部' },
  { id: '5', name: '教学短视屏素材_01.mp4', type: 'video', size: '89.2 MB', updatedAt: '2024-03-05', author: '张老师' },
  { id: '6', name: '实战任务说明书.docx', type: 'doc', size: '850 KB', updatedAt: '2024-03-01', author: '李老师' },
];

export default function ResourceManager() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const typeMap = {
    all: { label: '全部', icon: File },
    doc: { label: '文档', icon: FileText, color: 'text-blue-500' },
    ppt: { label: '演示文稿', icon: Presentation, color: 'text-orange-500' },
    sheet: { label: '表格', icon: FileSpreadsheet, color: 'text-green-500' },
    image: { label: '图片', icon: ImageIcon, color: 'text-purple-500' },
    video: { label: '视频', icon: Film, color: 'text-red-500' },
    other: { label: '其他', icon: File, color: 'text-gray-500' },
  };

  const filteredResources = MOCK_RESOURCES.filter(res => {
    if (filter !== 'all' && res.type !== filter) return false;
    if (search && !res.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight leading-tight">资源管理</h1>
          <p className="text-on-surface-variant mt-2">统一管理教学素材，支持文档、表格、PPT、多媒体资源的在线存储与调用。</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="bg-surface border border-outline-variant text-on-surface px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-surface-container transition-all">
              <FolderPlus className="w-4 h-4" /> 新建文件夹
           </button>
           <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90 shadow-md transition-all">
              <Upload className="w-4 h-4" /> 上传资料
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
              placeholder="搜索资源名称..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-all text-sm"
            />
         </div>
      </div>

      <div className="bg-white border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant px-6">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">资源名称</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">大小</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">修改日期</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">上传者</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/30">
            {filteredResources.map(res => {
              const Icon = typeMap[res.type].icon;
              return (
                <tr key={res.id} className="hover:bg-surface-container-lowest transition-all group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className={cn("w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center", typeMap[res.type].color)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-on-surface truncate max-w-xs">{res.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm text-on-surface-variant">{res.size}</td>
                  <td className="px-8 py-4 text-sm text-on-surface-variant font-mono">{res.updatedAt}</td>
                  <td className="px-8 py-4 text-sm text-on-surface-variant">{res.author}</td>
                  <td className="px-8 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all"><Download className="w-4 h-4" /></button>
                       <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-error transition-all"><Trash2 className="w-4 h-4" /></button>
                       <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredResources.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center opacity-30 gap-4">
             <Filter className="w-16 h-16" />
             <p className="text-lg font-bold">没有找到符合条件的资源</p>
          </div>
        )}
      </div>
    </div>
  );
}
