import React, { useState } from 'react';
import { Textbook, TextbookStatus, TextbookType, AcademicStage } from '../types';
import { MOCK_TEXTBOOKS } from '../constants';
import { 
  Plus, 
  Search, 
  Edit3, 
  Globe, 
  FileText, 
  Sparkles, 
  Users, 
  History, 
  Filter, 
  ChevronDown, 
  LayoutGrid, 
  List as ListIcon, 
  Eye, 
  Download, 
  Copy, 
  Archive,
  MoreVertical,
  BookOpen,
  FileUp,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeacherWorkspace() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<string>('recent-update');
  
  // Import Modal State
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<'idle' | 'uploading' | 'parsing' | 'success' | 'error'>('idle');
  const [importProgress, setImportProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  
  // Local state to simulate status changes in current session
  const [textbooks, setTextbooks] = useState<Textbook[]>(MOCK_TEXTBOOKS);
  
  const navigate = useNavigate();

  const handleOffline = (id: string) => {
    setTextbooks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'draft', updateTime: '刚刚' } : t
    ));
  };

  const statusMap: Record<TextbookStatus, string> = {
    draft: '草稿',
    pending: '待审核',
    published: '已发布',
    offline: '已下线',
    archived: '已归档'
  };

  const currentUserId = 'u1'; // Simulation

  const getStatusStyle = (status: TextbookStatus) => {
    switch (status) {
      case 'published': return 'bg-success/10 text-success border-success/20';
      case 'draft': return 'bg-primary/10 text-primary border-primary/20';
      case 'offline': return 'bg-error/10 text-error border-error/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      default: return 'bg-outline-variant text-outline border-outline-variant';
    }
  };

  const canEdit = (textbook: Textbook) => {
    return textbook.status === 'draft' || textbook.status === 'offline';
  };

  const typeMap: Record<TextbookType, string> = {
    foundation: '专业基础课',
    core: '专业核心课',
    extension: '专业拓展课'
  };

  const stageMap: Record<AcademicStage, string> = {
    'vocational-mid': '中职',
    'vocational-high': '高职',
    'undergraduate': '本科',
    'continuing': '继续教育'
  };

  const filtered = textbooks.filter(t => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (typeFilter !== 'all' && t.type !== typeFilter) return false;
    if (stageFilter !== 'all' && t.academicStage !== stageFilter) return false;
    if (search && !(t.title.includes(search) || (t.tags && t.tags.some(tag => tag.includes(search))))) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-on-surface tracking-tight">教材编写工作台</h2>
          <p className="text-on-surface-variant mt-2 text-lg">构建、管理与优化您的数字教材资源。</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsImportModalOpen(true)}
            className="bg-surface border border-outline-variant text-on-surface px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-surface-container transition-all"
          >
            <Download className="w-5 h-5" />
            批量导入
          </button>
          <button 
            onClick={() => navigate('/teacher/create-textbook')}
            className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg"
          >
            <Plus className="w-5 h-5" />
            新建教材
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-outline-variant rounded-3xl p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline ml-1">教材状态</label>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all appearance-none"
            >
              <option value="all">全部状态</option>
              {Object.entries(statusMap).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline ml-1">教材类型</label>
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all appearance-none"
            >
              <option value="all">全部类型</option>
              {Object.entries(typeMap).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline ml-1">适用学段</label>
            <select 
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all appearance-none"
            >
              <option value="all">全部学段</option>
              {Object.entries(stageMap).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline ml-1">排序方式</label>
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all appearance-none"
            >
              <option value="recent-update">最近更新</option>
              <option value="recent-create">最近创建</option>
              <option value="popularity">学习人数</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline ml-1">搜索关键词</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type="text" 
                placeholder="名称/标签..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl text-sm outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-outline-variant/30">
          <div className="text-xs font-bold text-outline">
            共找到 <span className="text-primary">{filtered.length}</span> 本教材
          </div>
          <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-xl border border-outline-variant">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-white text-primary shadow-sm" : "text-outline hover:text-on-surface")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-lg transition-all", viewMode === 'list' ? "bg-white text-primary shadow-sm" : "text-outline hover:text-on-surface")}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map(textbook => (
            <div 
              key={textbook.id}
              onClick={() => navigate(`/teacher/textbook/${textbook.id}`)}
              className="group bg-white border border-outline-variant rounded-[2rem] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col h-full border-b-4 border-primary/5 hover:border-primary"
            >
              <div className="aspect-[1.4] relative overflow-hidden bg-surface-container">
                <img src={textbook.cover} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt="cover" />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className={cn(
                    "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border backdrop-blur-md bg-opacity-90",
                    getStatusStyle(textbook.status)
                  )}>
                    {statusMap[textbook.status]}
                  </span>
                  {textbook.ownerId !== currentUserId && (
                    <div className="relative inline-flex">
                      <span className="px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border backdrop-blur-md bg-purple-500/10 text-purple-600 border-purple-500/20 shadow-sm">
                        协作中心
                      </span>
                      {textbook.lastUpdateBy && textbook.lastUpdateBy.userId !== currentUserId && (
                        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-error border border-white"></span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold line-clamp-1 mb-2 group-hover:text-primary transition-colors">《{textbook.title}》</h3>
                <div className="flex items-center gap-3 text-[10px] font-black text-outline uppercase tracking-widest mb-4">
                  <span>{typeMap[textbook.type]}</span>
                  <span>{textbook.version}</span>
                </div>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-6">
                  {textbook.description}
                </p>
                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-bold text-outline">
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {textbook.studentsCount}</span>
                    <span>{textbook.updateTime} 更新</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    {textbook.status === 'published' ? (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleOffline(textbook.id); }}
                        className="flex-1 py-2.5 bg-error/10 text-error border border-error/20 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-error hover:text-white transition-all shadow-sm"
                      >
                        下架进入编辑
                      </button>
                    ) : (
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          if (canEdit(textbook)) navigate(`/teacher/editor/${textbook.id}`);
                        }}
                        className={cn(
                          "flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl shadow-md transition-all",
                          canEdit(textbook) ? "bg-primary text-white hover:opacity-90" : "bg-surface-container text-outline cursor-not-allowed"
                        )}
                      >
                        {textbook.lastUpdateBy && textbook.lastUpdateBy.userId !== currentUserId ? '同步并编辑' : '继续编辑'}
                      </button>
                    )}
                    
                    {textbook.ownerId !== currentUserId && textbook.lastUpdateBy && (
                       <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          alert(`查看来自 ${textbook.lastUpdateBy?.userName} 的更新动态...\n更新时间: ${textbook.lastUpdateBy?.at}`);
                        }}
                        className="p-2.5 bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-xl border border-purple-200 transition-all group/tip"
                        title="查看协作更新"
                      >
                        <Sparkles className="w-4 h-4 animate-pulse" />
                      </button>
                    )}

                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(`/teacher/reader/${textbook.id}/c1-1`); }}
                      className="p-2.5 bg-surface-container text-outline hover:text-primary hover:bg-primary/5 rounded-xl border border-outline-variant transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">教材预览</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">类型/学段</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">版本状态</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline">人数/更新</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-outline text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {filtered.map(textbook => (
                <tr key={textbook.id} className="hover:bg-surface-container-lowest transition-all group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <img src={textbook.cover} className="w-12 h-16 rounded-lg object-cover border border-outline-variant" alt="cover" />
                      <div>
                        <h3 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/teacher/textbook/${textbook.id}`)}>《{textbook.title}》</h3>
                        <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{textbook.subtitle || '-'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold text-on-surface">{typeMap[textbook.type]}</div>
                      <div className="text-[9px] text-on-surface-variant font-medium">{stageMap[textbook.academicStage]} · {textbook.subject}</div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="space-y-1">
                      <div className="text-xs font-mono font-bold text-primary">{textbook.version}</div>
                      <span className={cn(
                        "inline-block px-2 py-0.5 rounded text-[8px] font-bold uppercase border",
                        getStatusStyle(textbook.status)
                      )}>{statusMap[textbook.status]}</span>
                      {textbook.ownerId !== currentUserId && (
                        <div className="text-[8px] text-purple-600 font-bold uppercase tracking-tighter">协作教材</div>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold flex items-center gap-1"><Users className="w-3 h-3 text-primary" /> {textbook.studentsCount}</div>
                      <div className="text-[9px] text-on-surface-variant">{textbook.updateTime}</div>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 pr-2">
                       <button onClick={() => navigate(`/teacher/editor/${textbook.id}`)} className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all"><Edit3 className="w-4 h-4" /></button>
                       <button onClick={() => navigate(`/teacher/reader/${textbook.id}/c1-1`)} className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all"><Eye className="w-4 h-4" /></button>
                       <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary transition-all"><Download className="w-4 h-4" /></button>
                       <div className="relative group/more">
                          <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant"><MoreVertical className="w-4 h-4" /></button>
                          <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-outline-variant shadow-xl rounded-xl hidden group-hover/more:block z-50 overflow-hidden">
                             <button className="w-full px-4 py-2 text-left text-[10px] font-bold hover:bg-surface-container flex items-center gap-2"><Copy className="w-3.5 h-3.5" /> 复制教材</button>
                             <button className="w-full px-4 py-2 text-left text-[10px] font-bold hover:bg-surface-container text-error flex items-center gap-2"><Archive className="w-3.5 h-3.5" /> 归档教材</button>
                          </div>
                       </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AnimatePresence>
        {isImportModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => importStatus !== 'uploading' && importStatus !== 'parsing' && setIsImportModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-outline-variant p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-on-surface tracking-tight">批量导入教材</h3>
                  <p className="text-sm text-on-surface-variant font-medium">支持 .docx, .pdf, .zip 格式文件</p>
                </div>
                <button 
                  onClick={() => setIsImportModalOpen(false)}
                  className="p-3 hover:bg-surface-container rounded-2xl text-outline transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {importStatus === 'idle' && (
                <div 
                  className="border-2 border-dashed border-outline-variant rounded-[2rem] p-12 text-center space-y-4 hover:border-primary/50 transition-all group cursor-pointer bg-surface-container-low"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file) {
                      setFileName(file.name);
                      handleStartImport();
                    }
                  }}
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0];
                      if (file) {
                        setFileName(file.name);
                        handleStartImport();
                      }
                    };
                    input.click();
                  }}
                >
                  <div className="w-20 h-20 bg-primary/5 rounded-[1.5rem] flex items-center justify-center mx-auto text-primary group-hover:scale-110 transition-transform duration-500">
                    <FileUp className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-on-surface">点击或拖拽文件至此处上传</p>
                    <p className="text-sm text-outline font-medium mt-1">最大支持 500MB 的文件</p>
                  </div>
                  <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20">
                    选择本地文件
                  </button>
                </div>
              )}

              {(importStatus === 'uploading' || importStatus === 'parsing') && (
                <div className="py-12 text-center space-y-6">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping opacity-25" />
                    <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center border-4 border-primary/20">
                      <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-on-surface">
                      {importStatus === 'uploading' ? '正在上传文件...' : '正在智能分析目录及内容...'}
                    </p>
                    <p className="text-sm text-outline font-medium mt-1">{fileName}</p>
                  </div>
                  <div className="max-w-xs mx-auto space-y-2">
                    <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${importProgress}%` }}
                        className="h-full bg-primary"
                      />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary text-right">{importProgress}%</p>
                  </div>
                </div>
              )}

              {importStatus === 'success' && (
                <div className="py-12 text-center space-y-6">
                   <motion.div 
                     initial={{ scale: 0.5, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto text-success border-4 border-success/20"
                   >
                     <CheckCircle2 className="w-12 h-12" />
                   </motion.div>
                   <div>
                     <p className="text-2xl font-bold text-on-surface italic tracking-tight">导入成功！</p>
                     <p className="text-sm text-on-surface-variant font-medium mt-2">已成功解析 12 个章节，348 个知识点</p>
                   </div>
                   <div className="flex gap-4 pt-4">
                     <button 
                       onClick={() => setIsImportModalOpen(false)}
                       className="flex-1 bg-surface border border-outline-variant text-on-surface py-4 rounded-2xl font-bold text-sm hover:bg-surface-container transition-all"
                     >
                       返回工作台
                     </button>
                     <button 
                       onClick={() => navigate('/teacher/editor/1')}
                       className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold text-sm shadow-xl shadow-primary/20"
                     >
                       立即进入编辑
                     </button>
                   </div>
                </div>
              )}

              {importStatus === 'error' && (
                <div className="py-12 text-center space-y-6">
                   <div className="w-24 h-24 bg-error/10 rounded-full flex items-center justify-center mx-auto text-error border-4 border-error/20">
                     <AlertCircle className="w-12 h-12" />
                   </div>
                   <div>
                     <p className="text-2xl font-bold text-on-surface italic tracking-tight">解析失败</p>
                     <p className="text-sm text-error font-medium mt-2">文件格式不符合 BoTrix 标准排版要求</p>
                   </div>
                   <p className="text-xs text-outline leading-relaxed max-w-xs mx-auto">
                     请确保您的文件包含清晰的一级及二级标题，或尝试使用我们的 Word 插件进行预处理。
                   </p>
                   <button 
                     onClick={() => setImportStatus('idle')}
                     className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-sm shadow-xl shadow-primary/20"
                   >
                     重新尝试
                   </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

  function handleStartImport() {
    setImportStatus('uploading');
    setImportProgress(0);
    
    // Simulate upload
    const uploadInterval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setImportStatus('parsing');
          setImportProgress(0);
          
          // Simulate parsing
          const parseInterval = setInterval(() => {
            setImportProgress(p => {
              if (p >= 100) {
                clearInterval(parseInterval);
                // 90% chance of success for demo
                const isSuccess = Math.random() > 0.1;
                setImportStatus(isSuccess ? 'success' : 'error');
                return 100;
              }
              return p + 5;
            });
          }, 100);
          
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }
}
