import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  Layout, 
  FilePlus, 
  ChevronRight,
  Info,
  Globe,
  Tag,
  Sparkles,
  Loader2,
  CheckCircle2,
  Plus,
  Trash2,
  GripVertical,
  Edit3,
  Wand2,
  AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { TextbookType, AcademicStage } from '../types';

interface GeneratedChapter {
  id: string;
  title: string;
  subchapters: string[];
}

export default function CreateTextbook() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'blank' | 'ai-gen' | 'import'>('blank');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    type: 'foundation' as TextbookType,
    subject: '电子商务',
    academicStage: 'undergraduate' as AcademicStage,
    specialty: '',
    tags: [] as string[],
    description: '',
    copyright: 'school',
    publisher: 'none',
    aiPrompt: ''
  });

  const [generatedChapters, setGeneratedChapters] = useState<GeneratedChapter[]>([]);

  const [isParsing, setIsParsing] = useState(false);
  const [parseProgress, setParseProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [extractedResources, setExtractedResources] = useState<string[]>([]);
  const [isDecomposing, setIsDecomposing] = useState(false);
  const [showExtracted, setShowExtracted] = useState(false);

  const [tagInput, setTagInput] = useState('');

  const addTag = () => {
    if (tagInput && formData.tags.length < 10 && !formData.tags.includes(tagInput)) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput] });
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  const handleSmartIdentify = () => {
    if (!formData.aiPrompt) return;
    setIsDecomposing(true);
    // Simulate AI extraction
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        title: prev.aiPrompt.includes('电子商务') ? '数字时代：大宗商品电子商务战略' : prev.title || '智能教材示例',
        type: 'core',
        subject: prev.aiPrompt.includes('电商') ? '电子商务' : '综合学科',
        academicStage: 'undergraduate',
        tags: ['AI生成', '案例丰富', '实训导向']
      }));
      setIsDecomposing(false);
      setShowExtracted(true);
    }, 1500);
  };

  const startDocumentAnalysis = () => {
    if (uploadedFiles.length === 0) return;
    setIsParsing(true);
    setParseProgress(0);
    
    const interval = setInterval(() => {
      setParseProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsParsing(false);
            setGeneratedChapters([
              { id: 'p1', title: '第1章 行业概论（从文档提取）', subchapters: ['1.1 市场规模分析', '1.2 竞争格局', '1.3 关键成功因素'] },
              { id: 'p2', title: '第2章 技术架构（从文档提取）', subchapters: ['2.1 前端技术栈', '2.2 后端服务化', '2.3 数据持久化方案'] },
            ]);
            setExtractedResources(['24个知识点图谱', '8个实操案例（字节跳动、美团等）', '15道课后习题', '3个配套视频资源链接']);
            setFormData(prev => ({ ...prev, title: '从文档解析：' + uploadedFiles[0].name.split('.')[0] }));
            setStep(4);
          }, 800);
          return 100;
        }
        return prev + 8;
      });
    }, 120);
  };

  const startAIGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setStep(4);
    
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsGenerating(false);
            setGeneratedChapters([
              { id: '1', title: '第一章 电子商务导论', subchapters: ['1.1 电子商务定义', '1.2 发展历程', '1.3 核心商业模式'] },
              { id: '2', title: '第二章 网络营销策略', subchapters: ['2.1 搜索引擎营销', '2.2 社交媒体营销', '2.3 内容生成策略'] },
              { id: '3', title: '第三章 电子支付与安全', subchapters: ['3.1 移动支付技术', '3.2 网络安全协议', '3.3 风险评估'] },
              { id: '4', title: '第四章 跨境电商运营', subchapters: ['4.1 供应链管理', '4.2 物流体系', '4.3 法律合规'] },
            ]);
            setExtractedResources(['基于教学大纲生成的各章小结', 'AI 生成的 12 个行业前沿互动区块']);
          }, 800);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
            if (step > 1) {
              if (method === 'ai-gen' && step === 4) setStep(2);
              else if (method === 'import' && step === 5) setStep(1);
              else if (method === 'import' && step === 4) setStep(5);
              else setStep(step - 1);
            }
            else navigate('/teacher/workspace');
          }}
          className="p-3 hover:bg-surface-container rounded-full text-on-surface-variant transition-all"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">
            {method === 'ai-gen' && step > 1 ? 'AI 灵感创作模式' : method === 'import' && step > 1 ? 'AI 文档重构模式' : '新建数字教材'}
          </h1>
          <div className="flex items-center gap-2 text-on-surface-variant mt-1">
             <span className={cn("text-[10px] font-black uppercase tracking-widest", step === 1 ? "text-primary" : "text-outline")}>1. 选择方式</span>
             <ChevronRight className="w-3 h-3 text-outline" />
             <span className={cn("text-[10px] font-black uppercase tracking-widest", (step === 2 || step === 5 || (method === 'import' && step === 4)) ? "text-primary" : "text-outline")}>
               {method === 'ai-gen' ? '2. 智能需求解析' : method === 'import' ? '2. 文档深度解析' : '2. 基础信息填写'}
             </span>
             {step === 4 && (
               <>
                 <ChevronRight className="w-3 h-3 text-outline" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-primary">3. 结果审核</span>
               </>
             )}
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-500">
          {[
            { id: 'blank', title: '空白创建', desc: '手动录入结构，从零开始构建', icon: FilePlus, color: 'text-blue-500 bg-blue-50' },
            { id: 'ai-gen', title: 'AI 智能创作', desc: '输入一段想法，AI 自动拆解并生成', icon: Sparkles, color: 'text-purple-500 bg-purple-50' },
            { id: 'import', title: '文档解析', desc: '上传已有文档，AI 提取知识点并重构', icon: Upload, color: 'text-orange-500 bg-orange-50' },
          ].map((item) => (
            <div 
              key={item.id}
              onClick={() => { 
                setMethod(item.id as any); 
                if (item.id === 'import') setStep(5);
                else setStep(2); 
              }}
              className={cn(
                "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer flex flex-col items-center text-center group",
                method === item.id ? "border-primary bg-primary/[0.02]" : "border-outline-variant hover:border-primary/50 bg-white"
              )}
            >
              <div className={cn("w-20 h-20 rounded-[2rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", item.color)}>
                <item.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">{item.desc}</p>
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-all", method === item.id ? "bg-primary text-white" : "bg-surface-container text-outline group-hover:bg-primary group-hover:text-white")}>
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      )}

      {step === 5 && method === 'import' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section className="bg-white border-2 border-orange-200 rounded-[2.5rem] p-12 shadow-xl shadow-orange-500/5 text-center space-y-10">
             {!isParsing ? (
               <>
                 <div className="max-w-md mx-auto space-y-4">
                    <div className="w-20 h-20 rounded-3xl bg-orange-100 flex items-center justify-center text-orange-600 mx-auto">
                       <Upload className="w-10 h-10" />
                    </div>
                    <div>
                       <h2 className="text-2xl font-bold">上传教学资料</h2>
                       <p className="text-sm text-on-surface-variant mt-2">支持 DOCX, PDF, PPTX 格式。AI 将自动为您识别目录大纲、案例研究、知识点及各种配套资源。</p>
                    </div>
                 </div>

                 <div 
                   className="border-4 border-dashed border-orange-100 rounded-[2rem] p-16 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer group"
                   onDragOver={(e) => e.preventDefault()}
                   onDrop={(e) => {
                     e.preventDefault();
                     const files = Array.from(e.dataTransfer.files);
                     setUploadedFiles(prev => [...prev, ...files]);
                   }}
                   onClick={() => {
                     const input = document.createElement('input');
                     input.type = 'file';
                     input.multiple = true;
                     input.onchange = (e) => {
                       const files = Array.from((e.target as HTMLInputElement).files || []);
                       setUploadedFiles(prev => [...prev, ...files]);
                     };
                     input.click();
                   }}
                 >
                    {uploadedFiles.length > 0 ? (
                      <div className="space-y-4">
                         {uploadedFiles.map((f, i) => (
                           <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-orange-200 text-left">
                              <FileText className="w-6 h-6 text-orange-500" />
                              <div className="flex-1">
                                 <div className="text-sm font-bold truncate">{f.name}</div>
                                 <div className="text-[10px] text-outline font-medium">{(f.size / 1024 / 1024).toFixed(2)} MB</div>
                              </div>
                              <button onClick={(e) => {
                                e.stopPropagation();
                                setUploadedFiles(prev => prev.filter((_, idx) => idx !== i));
                              }} className="p-2 hover:bg-error/10 hover:text-error rounded-lg">
                                 <Trash2 className="w-4 h-4" />
                              </button>
                           </div>
                         ))}
                         <button className="text-xs font-bold text-orange-600 hover:underline">继续添加文件...</button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                         <p className="text-lg font-bold text-outline group-hover:text-orange-500">拖拽文件至此 或 点击上传</p>
                         <p className="text-xs text-outline/60">AI 建议上传课程大纲 + 教师手册 + 历史课件，效果更佳</p>
                      </div>
                    )}
                 </div>

                 <button 
                   onClick={startDocumentAnalysis}
                   disabled={uploadedFiles.length === 0}
                   className={cn(
                     "px-20 py-5 font-black uppercase tracking-widest text-lg rounded-[2rem] shadow-2xl transition-all flex items-center gap-4 mx-auto",
                     uploadedFiles.length > 0 ? "bg-orange-500 text-white hover:scale-105 shadow-orange-500/30" : "bg-outline-variant text-outline cursor-not-allowed"
                   )}
                 >
                    <Sparkles className="w-6 h-6" />
                    立即开始 AI 文档解析
                 </button>
               </>
             ) : (
               <div className="py-20 space-y-12 animate-in fade-in zoom-in">
                  <div className="relative mx-auto w-32 h-32">
                     <div className="absolute inset-0 bg-orange-500/20 blur-3xl animate-pulse rounded-full" />
                     <div className="relative w-full h-full rounded-[2.5rem] bg-orange-500 flex items-center justify-center text-white shadow-2xl animate-bounce">
                        <FileText className="w-16 h-16" />
                     </div>
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight">AI 深度文档解析中...</h2>
                    <p className="text-on-surface-variant max-w-md mx-auto leading-relaxed">
                       正在通过 NLP 技术提取文档中的核心章节、知识图谱、实战案例及教学资源，并重构为数字教材结构。
                    </p>
                  </div>
                  <div className="w-full max-w-md mx-auto space-y-6">
                     <div className="w-full bg-surface-container rounded-full h-3 p-1">
                       <div 
                         className="bg-orange-500 h-full rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.5)]" 
                         style={{ width: `${parseProgress}%` }}
                       />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", parseProgress > 25 ? "text-orange-500" : "text-outline")}>提取大纲目录</div>
                        <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", parseProgress > 50 ? "text-orange-500" : "text-outline")}>识别知识模块</div>
                        <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", parseProgress > 75 ? "text-orange-500" : "text-outline")}>解析案例内容</div>
                        <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", parseProgress >= 100 ? "text-orange-500" : "text-outline")}>索引各种资源</div>
                     </div>
                  </div>
               </div>
             )}
          </section>
        </div>
      )}

      {step === 2 && method === 'ai-gen' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="lg:col-span-12">
              <section className="bg-white border-2 border-primary/20 rounded-[2.5rem] p-8 lg:p-12 shadow-xl shadow-primary/5 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Sparkles className="w-48 h-48 text-primary" />
                 </div>
                 
                 <div className="relative space-y-8">
                    <div className="flex items-center gap-4">
                       <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white">
                          <Wand2 className="w-7 h-7" />
                       </div>
                       <div>
                          <h2 className="text-2xl font-bold">描述您的创作想法</h2>
                          <p className="text-sm text-on-surface-variant mt-1">支持直接粘贴课程要求、教学大纲或一段简短的想法，AI 将自动为您识别教材属性。</p>
                       </div>
                    </div>

                    <div className="relative">
                       <textarea 
                        placeholder="例如：我想要为大二学生写一本【电子商务专业核心课】教材，书名暂定《数字经济下的电商战略》。重点内容要包含人工智能在电商中的应用、跨境物流体系。风格要实操性强，案例要新..." 
                        rows={10}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-3xl px-8 py-8 text-lg focus:outline-none focus:border-primary transition-all resize-none shadow-inner leading-relaxed"
                        value={formData.aiPrompt}
                        onChange={(e) => setFormData({...formData, aiPrompt: e.target.value})}
                       />
                       <div className="absolute bottom-6 right-6 flex items-center gap-3">
                          <button 
                            className="bg-surface-container border border-outline-variant px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-surface-container-high transition-all"
                          >
                             <Upload className="w-4 h-4" /> 上传参考资料
                          </button>
                          <button 
                            onClick={handleSmartIdentify}
                            disabled={!formData.aiPrompt || isDecomposing}
                            className={cn(
                              "px-8 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg",
                              formData.aiPrompt && !isDecomposing ? "bg-primary text-white hover:scale-105" : "bg-outline-variant text-outline cursor-not-allowed"
                            )}
                          >
                             {isDecomposing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                             {isDecomposing ? '正在解析深度需求...' : '智能拆解需求'}
                          </button>
                       </div>
                    </div>

                    {showExtracted && (
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                         {[
                           { label: '教材名称', value: formData.title, field: 'title' },
                           { label: '所属学科', value: formData.subject, field: 'subject' },
                           { label: '教材类型', value: formData.type === 'core' ? '专业核心课' : '专业基础课', field: 'type' },
                           { label: '适用学段', value: '普通本科', field: 'academicStage' },
                         ].map((item, i) => (
                           <div key={i} className="p-4 bg-tertiary/5 border border-tertiary/10 rounded-2xl relative group">
                              <label className="text-[10px] font-black uppercase tracking-widest text-tertiary/60 block mb-1">{item.label}</label>
                              <div className="text-sm font-bold text-tertiary truncate">{item.value}</div>
                              <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all p-1 hover:bg-tertiary/10 rounded">
                                 <Edit3 className="w-3 h-3 text-tertiary" />
                              </button>
                           </div>
                         ))}
                      </div>
                    )}
                 </div>
              </section>
           </div>

           {showExtracted && (
             <div className="lg:col-span-12 flex justify-center pt-4">
                <button 
                  onClick={startAIGeneration}
                  className="px-20 py-5 bg-primary text-white font-black uppercase tracking-widest text-lg rounded-[2rem] shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-4 group"
                >
                   <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                   基于上述需求 开始目录生成
                </button>
             </div>
           )}
        </div>
      )}

      {step === 2 && method !== 'ai-gen' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <section className="bg-white border border-outline-variant rounded-[2.5rem] p-10 shadow-sm space-y-10">
              <div className="flex items-center gap-4 border-b border-outline-variant pb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                   <Info className="w-6 h-6" />
                </div>
                <div>
                   <h2 className="text-xl font-bold">基础资料设置</h2>
                   <p className="text-xs text-on-surface-variant mt-0.5">请填写教材的基本信息，这将用于生成版权页及目录信息。</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">教材名称 <span className="text-error">*</span></label>
                    <input 
                      type="text" 
                      placeholder="不超过 60 字" 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">副标题</label>
                    <input 
                      type="text" 
                      placeholder="可选，不超过 100 字" 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                      value={formData.subtitle}
                      onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">教材类型 <span className="text-error">*</span></label>
                    <div className="grid grid-cols-3 gap-2">
                       {[
                         { id: 'foundation', label: '专业基础课' },
                         { id: 'core', label: '专业核心课' },
                         { id: 'extension', label: '专业拓展课' }
                       ].map((t) => (
                         <button 
                           key={t.id}
                           onClick={() => setFormData({...formData, type: t.id as TextbookType})}
                           className={cn(
                             "py-2.5 rounded-lg text-xs font-bold border transition-all",
                             formData.type === t.id ? "bg-primary text-white border-primary" : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary/50"
                           )}
                         >
                           {t.label}
                         </button>
                       ))}
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">适用学段 <span className="text-error">*</span></label>
                    <select 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all appearance-none"
                      value={formData.academicStage}
                      onChange={(e) => setFormData({...formData, academicStage: e.target.value as AcademicStage})}
                    >
                       <option value="vocational-mid">中职</option>
                       <option value="vocational-high">高职</option>
                       <option value="undergraduate">本科</option>
                       <option value="continuing">继续教育</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">学科归属 <span className="text-error">*</span></label>
                    <select 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all appearance-none"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    >
                       <option value="电子商务">电子商务</option>
                       <option value="计算机科学">计算机科学</option>
                       <option value="艺术设计">艺术设计</option>
                       <option value="机械工程">机械工程</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">适用专业</label>
                    <input 
                      type="text" 
                      placeholder="例如：网络文学、数字媒体" 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                      value={formData.specialty}
                      onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    />
                 </div>
                 <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">关键词标签 (最多10个)</label>
                    <div className="flex flex-wrap gap-2 p-3 bg-surface-container-low border border-outline-variant rounded-xl">
                       {formData.tags.map(tag => (
                         <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded flex items-center gap-1">
                           {tag} <button onClick={() => removeTag(tag)} className="hover:text-error transition-all">×</button>
                         </span>
                       ))}
                       <input 
                         type="text" 
                         placeholder="输入并回车..." 
                         className="bg-transparent border-none focus:ring-0 text-xs flex-1 min-w-[120px]"
                         value={tagInput}
                         onChange={(e) => setTagInput(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && addTag()}
                       />
                    </div>
                 </div>
                 <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">教材简介 <span className="text-error">*</span></label>
                    <textarea 
                      placeholder="请输入教材简介，用于导出前言或详情展示..." 
                      rows={4}
                      className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all resize-none"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
                 <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">教材封面图</label>
                    <div className="aspect-[1.5] border-2 border-dashed border-outline-variant rounded-[1.5rem] flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/[0.02] transition-all cursor-pointer group">
                       <Upload className="w-8 h-8 text-outline group-hover:text-primary transition-all" />
                       <p className="text-xs font-bold text-outline group-hover:text-primary transition-all text-center px-4">拖拽图片至此或点击上传<br/><span className="font-medium text-[10px] mt-1 block">支持 JPG、PNG、WEBP 格式</span></p>
                    </div>
                 </div>
                 <div className="space-y-8">
                    <div className="space-y-2">
                       <label className="text-xs font-black uppercase tracking-widest text-outline ml-1">版权归属</label>
                       <select 
                         className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all appearance-none"
                         value={formData.copyright}
                         onChange={(e) => setFormData({...formData, copyright: e.target.value})}
                       >
                          <option value="personal">教师个人</option>
                          <option value="school">学校</option>
                          <option value="joint">联合开发</option>
                          <option value="platform">平台</option>
                       </select>
                    </div>
                 </div>
              </div>
           </section>

           <div className="flex items-center justify-end gap-4">
              <button 
                onClick={() => setStep(1)}
                className="px-8 py-3 bg-surface border border-outline-variant text-on-surface font-black uppercase tracking-widest rounded-xl hover:bg-surface-container transition-all"
              >
                返回
              </button>
              <button 
                onClick={() => {
                  if (method === 'ai-gen') setStep(3);
                  else navigate('/teacher/editor/new');
                }}
                className="px-12 py-3 bg-primary text-white font-black uppercase tracking-widest rounded-xl shadow-lg hover:opacity-90 transition-all"
              >
                {method === 'ai-gen' ? '下一步：配置 AI 生成' : '完成创建并进入编辑器'}
              </button>
           </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-8 animate-in fade-in zoom-in duration-700">
          <section className="bg-white border border-outline-variant rounded-[2.5rem] p-10 shadow-lg min-h-[500px] flex flex-col items-center justify-center text-center space-y-10 relative overflow-hidden">
             {isGenerating ? (
               <>
                 <div className="relative">
                   <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse rounded-full" />
                   <div className="relative w-24 h-24 rounded-[2rem] bg-primary flex items-center justify-center text-white shadow-2xl animate-bounce">
                     <Sparkles className="w-12 h-12" />
                   </div>
                 </div>
                 <div>
                   <h2 className="text-2xl font-bold mb-3 tracking-tight">AI 正在为您精心规划目录...</h2>
                   <p className="text-on-surface-variant text-sm max-w-md mx-auto">
                     正在结合您的需求对《{formData.title}》进行全方位的知识图谱分析、章节规划与内容填充。
                   </p>
                 </div>
                 <div className="w-full max-w-md bg-surface-container rounded-full h-3 p-1">
                   <div 
                     className="bg-primary h-full rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(var(--primary-color),0.5)]" 
                     style={{ width: `${generationProgress}%` }}
                   />
                 </div>
                 <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                    <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", generationProgress > 20 ? "text-primary" : "text-outline")}>大纲规划</div>
                    <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", generationProgress > 50 ? "text-primary" : "text-outline")}>内容填充</div>
                    <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", generationProgress > 75 ? "text-primary" : "text-outline")}>习题生成</div>
                    <div className={cn("text-[10px] font-black uppercase tracking-widest transition-all", generationProgress >= 100 ? "text-primary" : "text-outline")}>结构优化</div>
                 </div>
               </>
             ) : (
               <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
                  <div className="flex items-center justify-between border-b border-outline-variant pb-6 mb-2">
                    <div className="flex items-center gap-4">
                       <CheckCircle2 className="w-8 h-8 text-tertiary" />
                       <div className="text-left">
                          <h2 className="text-xl font-bold">AI 生成完成</h2>
                          <p className="text-xs text-on-surface-variant mt-0.5">请检查并根据需要微调生成的目录结构。</p>
                       </div>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={startAIGeneration} className="px-4 py-2 text-[10px] font-black border border-outline-variant rounded-xl hover:bg-surface-container-low">重新生成</button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                     <div className="md:col-span-8 space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        <div className="flex items-center gap-2 mb-2 px-2">
                           <Layout className="w-4 h-4 text-outline" />
                           <span className="text-xs font-bold text-outline uppercase tracking-wider">目录结构预览</span>
                        </div>
                        {generatedChapters.map((chapter, i) => (
                          <div key={chapter.id} className="group p-6 bg-surface-container-low border border-outline-variant rounded-2xl text-left hover:border-primary/40 transition-all">
                             <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                   <GripVertical className="w-4 h-4 text-outline" />
                                   <span className="text-base font-bold text-on-surface">{chapter.title}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                   <button className="p-1.5 text-outline hover:text-primary transition-all"><Edit3 className="w-4 h-4" /></button>
                                   <button className="p-1.5 text-outline hover:text-error transition-all"><Trash2 className="w-4 h-4" /></button>
                                </div>
                             </div>
                             <div className="pl-7 grid grid-cols-1 gap-2">
                                {chapter.subchapters.map((sub, si) => (
                                  <div key={si} className="flex items-center justify-between p-3 bg-white rounded-xl border border-outline-variant/30 text-xs font-medium">
                                     {sub}
                                     <button onClick={() => {}} className="opacity-0 group-hover:opacity-100 p-1 hover:text-error"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                ))}
                                <button className="flex items-center gap-1.5 p-2.5 border border-dashed border-outline-variant rounded-lg text-[10px] font-bold text-outline hover:text-primary hover:border-primary/50 transition-all mt-2">
                                   <Plus className="w-3.5 h-3.5" /> 添加小节
                                </button>
                             </div>
                          </div>
                        ))}
                     </div>
                     
                     <div className="md:col-span-4 space-y-6">
                        <div className="p-6 bg-surface-container-high rounded-3xl border border-outline-variant space-y-6">
                           <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
                              <Sparkles className="w-4 h-4 text-primary" />
                              <span className="text-xs font-bold uppercase tracking-widest">提取/生成的资源</span>
                           </div>
                           <div className="space-y-3">
                              {extractedResources.length > 0 ? extractedResources.map((res, i) => (
                                <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-outline-variant/30 text-[11px] leading-relaxed">
                                   <CheckCircle2 className="w-3.5 h-3.5 text-tertiary mt-0.5 shrink-0" />
                                   <span className="font-medium text-on-surface-variant font-mono">{res}</span>
                                </div>
                              )) : (
                                <div className="text-[11px] text-outline text-center py-4 italic">暂无提取的资源</div>
                              )}
                           </div>
                        </div>

                        <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                           <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-3">下一步指引</h4>
                           <p className="text-[11px] text-on-surface-variant leading-relaxed">
                              点击下方按钮将进入详细编辑器。生成的目录与提取的资源将自动填充，您可以继续进行图文精修、交互块替换以及发布管理。
                           </p>
                        </div>
                     </div>
                  </div>

                  <div className="flex items-center justify-center pt-8 border-t border-outline-variant">
                     <button 
                        onClick={() => navigate('/teacher/editor/new')}
                        className="px-20 py-4 bg-primary text-white font-black uppercase tracking-widest rounded-2xl shadow-xl hover:scale-105 transition-all text-sm flex items-center gap-3"
                     >
                        确认并进入编辑器完成内容构建
                        <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>
               </div>
             )}
          </section>
        </div>
      )}
    </div>
  );
}

// Minimal Editor icon for reuse is redundant if we import it
