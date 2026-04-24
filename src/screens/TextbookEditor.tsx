import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Save, 
  Eye, 
  Globe, 
  Download, 
  Sparkles, 
  Layout, 
  Plus, 
  ChevronDown,
  GripVertical, 
  Settings2, 
  MoreVertical,
  Type,
  Type as TypeIcon,
  Square,
  Grid3X3,
  Image as ImageIcon,
  Film,
  Music,
  FileText,
  HelpCircle,
  MessageSquare,
  Zap,
  Box,
  AlertCircle,
  Users,
  Search,
  ImagePlus,
  FileSearch,
  Wand2,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Palette,
  Scissors,
  Printer,
  Table,
  FileDigit,
  Maximize2,
  Minimize2,
  HelpCircle as GlossaryIcon,
  ChevronRight,
  Trash2,
  Copy,
  FolderPlus,
  Eraser,
  List,
  ListOrdered,
  Paintbrush,
  CaseSensitive,
  Quote,
  Languages,
  Highlighter,
  Subscript,
  Superscript,
  Undo2,
  Redo2,
  CheckCircle, 
  ClipboardPaste, 
  ChevronUp, 
  Replace,
  MousePointer2,
  CaseUpper,
  Baseline,
  Strikethrough,
  SendHorizontal,
  Atom,
  Columns as ColumnsIcon,
  Columns2,
  Hash,
  Stamp,
  BookOpen,
  LayoutGrid,
  FileCheck,
  History,
  Scaling,
  Maximize,
  PenTool,
  BookType,
  FileBadge,
  Layers,
  Shapes,
  Puzzle,
  Frame,
  FileSignature,
  FileBarChart,
  UserPlus,
  Link as LinkIcon,
  Book,
  Ruler,
  Grid,
  ZoomIn,
  Split,
  WholeWord,
  LanguagesIcon,
  FileJson,
  CheckCircle2,
  FileCode,
  LayoutTemplate,
  FilePlus,
  ArrowRightLeft,
  RotateCw,
  Grid3X3 as BorderAll,
  Pipette,
  FileText as FileLines,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import { MOCK_TEXTBOOKS } from '../constants';

export default function TextbookEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const textbook = MOCK_TEXTBOOKS.find(t => t.id === id) || MOCK_TEXTBOOKS[0];
  const [activeTab, setActiveTab] = useState<'ai' | 'content' | 'attribute'>('ai');
  const [activeRibbonTab, setActiveRibbonTab] = useState('开始');
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>('b1');
  const [showSyncNotice, setShowSyncNotice] = useState(false);
  const [syncUser, setSyncUser] = useState<{name: string, at: string} | null>(null);

  // AI Assistant States
  const [aiSubTab, setAiSubTab] = useState<'text' | 'image' | 'search'>('text');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  // Formatting States
  const [fontSize, setFontSize] = useState('16');
  const [fontFamily, setFontFamily] = useState('微软雅黑');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right' | 'justify'>('left');
  const [zoom, setZoom] = useState(100);
  const [selectionRect, setSelectionRect] = useState<{ top: number, left: number } | null>(null);

  // AI Creation State
  const [isAICreationOpen, setIsAICreationOpen] = useState(false);
  const [aiInputValue, setAiInputValue] = useState('');
  const [isDeepThinking, setIsDeepThinking] = useState(false);
  const [isCollaborationModalOpen, setIsCollaborationModalOpen] = useState(false);
  const [isAiSidebarOpen, setIsAiSidebarOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: '您好！我是您的教材创作助手。您可以问我关于内容生成、排版建议或者知识点梳理的任何问题。' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = { role: 'user' as const, content: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsAiGenerating(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiMsg = { role: 'ai' as const, content: `为您找到关于"${userMsg.content}"的相关建议：建议您在这里增加一个交互式的案例块，以提高学生的参与度。` };
      setChatMessages(prev => [...prev, aiMsg]);
      setIsAiGenerating(false);
    }, 1500);
  };

  const handleBlockClick = (e: React.MouseEvent, id: string) => {
    setSelectedBlockId(id);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setSelectionRect({ top: rect.top - 60, left: rect.left + rect.width / 2 });
  };

  const handleAiGenerate = () => {
    if (!aiPrompt) return;
    setIsAiGenerating(true);
    setAiResult(null);
    
    // Simulate generation
    setTimeout(() => {
      setIsAiGenerating(false);
      if (aiSubTab === 'text') {
        setAiResult("这是一个由 AI 生成的专业段落，旨在解释短视频运营中的流量分发机制。通过对用户行为标签、实时反馈数据以及去中心化分发逻辑的深度耦合，系统能够筛选出最具潜力的优质内容进入下一级流量池...");
      } else if (aiSubTab === 'image') {
        setAiResult("https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000");
      } else {
        setAiResult([
          { title: '字节跳动分发白皮书 (2024)', summary: '探讨了兴趣推荐算法在垂直类目下的演进过程。' },
          { title: '短视频流量池阈值研究', summary: '定义了完播率、转粉率如何作为权重指标触发爆发式分发。' }
        ]);
      }
    }, 2000);
  };

  // Simulation of multi-user sync
  useEffect(() => {
    const timer = setTimeout(() => {
      setSyncUser({ name: '王教授', at: '刚刚' });
      setShowSyncNotice(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const collaborators = [
    { name: '周景瑞', role: 'owner', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=周' },
    { name: '王教授', role: 'editor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=王' },
    { name: '李老师', role: 'editor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=李' },
  ];

  // Mock Structure
  const [chapters, setChapters] = useState([
    { id: '1', title: '第一章 短视频运营基础', level: 'chapter', isOpen: true },
    { id: '1-1', title: '1.1 平台分发机制', level: 'section', isOpen: false },
    { id: '1-2', title: '1.2 用户心理洞察', level: 'section', isOpen: false },
    { id: '2', title: '第二章 内容策划实战', level: 'chapter', isOpen: false },
  ]);

  const renderHomeRibbon = () => (
    <>
       {/* Clipboard Group */}
       <div className="flex flex-col items-center h-full px-2 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-1">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all w-11">
                <Paintbrush className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">格式刷</span>
             </button>
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all w-11">
                <ClipboardPaste className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] mt-0.5 font-medium text-gray-600">粘贴</span>
                   <ChevronDown className="w-2 h-2 mt-0.5" />
                </div>
             </button>
             <div className="flex flex-col justify-center gap-0.5 ml-1">
                <button className="p-1 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[9px] text-gray-700 font-medium"><Scissors className="w-3.5 h-3.5" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[9px] text-gray-700 font-medium"><Copy className="w-3.5 h-3.5" /></button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">剪贴板</div>
       </div>

       {/* Font Group */}
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex flex-col justify-center gap-1">
             <div className="flex items-center gap-1">
                <div className="flex items-center bg-[#f5f6f7] border border-gray-200 rounded px-1.5 h-5.5 w-32">
                  <select className="bg-transparent text-[11px] w-full outline-none">
                     <option>宋体 (正文)</option>
                     <option>微软雅黑</option>
                     <option>黑体</option>
                  </select>
                  <ChevronDown className="w-2.5 h-2.5 text-gray-400" />
                </div>
                <div className="flex items-center bg-[#f5f6f7] border border-gray-200 rounded px-1.5 h-5.5 w-16">
                  <select className="bg-transparent text-[11px] w-full outline-none">
                     <option>五号</option>
                     <option>10.5</option>
                     <option>11</option>
                  </select>
                  <ChevronDown className="w-2.5 h-2.5 text-gray-400" />
                </div>
                <div className="flex items-center gap-0.5 ml-1">
                   <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-600 font-bold text-[10px]">A<ChevronUp className="w-2 h-2 inline" /></button>
                   <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-600 font-bold text-[10px]">A<ChevronDown className="w-2 h-2 inline" /></button>
                   <button className="p-1 hover:bg-[#f2f3f5] rounded"><CaseUpper className="w-3.5 h-3.5 text-gray-600" /></button>
                   <button className="p-1 hover:bg-[#f2f3f5] rounded"><Eraser className="w-3.5 h-3.5 text-error" /></button>
                </div>
             </div>
             <div className="flex items-center gap-0.5">
                <button onClick={() => setIsBold(!isBold)} className={cn("p-1 rounded transition-all", isBold ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><Bold className="w-3.5 h-3.5" /></button>
                <button onClick={() => setIsItalic(!isItalic)} className={cn("p-1 rounded transition-all", isItalic ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><Italic className="w-3.5 h-3.5" /></button>
                <button onClick={() => setIsUnderline(!isUnderline)} className={cn("p-1 rounded transition-all", isUnderline ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><Underline className="w-3.5 h-3.5" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><Strikethrough className="w-3.5 h-3.5" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700 font-bold text-[9px]">X<sub>2</sub></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700 font-bold text-[9px]">X<sup>2</sup></button>
                <div className="w-px h-3 bg-gray-200 mx-1" />
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><Sparkles className="w-3.5 h-3.5 text-primary" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700 flex flex-col items-center">
                   <Highlighter className="w-3.5 h-3.5 text-warning" />
                   <div className="h-0.5 w-3.5 bg-warning rounded-full mt-0.5" />
                </button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700 flex flex-col items-center">
                   <Baseline className="w-3.5 h-3.5 text-gray-900" />
                   <div className="h-0.5 w-3.5 bg-gray-900 rounded-full mt-0.5" />
                </button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">字体</div>
       </div>

       {/* Paragraph Group */}
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex flex-col justify-center gap-1">
             <div className="flex items-center gap-1">
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><List className="w-3.5 h-3.5" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><ListOrdered className="w-3.5 h-3.5" /></button>
                <div className="w-px h-3 bg-gray-200 mx-1" />
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><motion.div scale={0.9}><AlignLeft className="w-3.5 h-3.5 rotate-180" /></motion.div></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><AlignLeft className="w-3.5 h-3.5" /></button>
                <div className="w-px h-3 bg-gray-200 mx-1" />
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700 font-bold text-[9px]">A<sub>Z</sub></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><Baseline className="w-3.5 h-3.5" /></button>
             </div>
             <div className="flex items-center gap-0.5">
                <button onClick={() => setTextAlign('left')} className={cn("p-1 rounded transition-all", textAlign === 'left' ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><AlignLeft className="w-3.5 h-3.5" /></button>
                <button onClick={() => setTextAlign('center')} className={cn("p-1 rounded transition-all", textAlign === 'center' ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><AlignCenter className="w-3.5 h-3.5" /></button>
                <button onClick={() => setTextAlign('right')} className={cn("p-1 rounded transition-all", textAlign === 'right' ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><AlignRight className="w-3.5 h-3.5" /></button>
                <button onClick={() => setTextAlign('justify')} className={cn("p-1 rounded transition-all", textAlign === 'justify' ? "bg-primary/10 text-primary" : "hover:bg-[#f2f3f5] text-gray-700")}><AlignJustify className="w-3.5 h-3.5" /></button>
                <div className="w-px h-3 bg-gray-200 mx-1" />
                <div className="flex items-center hover:bg-[#f2f3f5] px-1 rounded cursor-pointer">
                   <Quote className="w-3 h-3 text-gray-600" />
                   <ChevronDown className="w-2 h-2 text-gray-400" />
                </div>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><Palette className="w-3.5 h-3.5" /></button>
                <button className="p-1 hover:bg-[#f2f3f5] rounded text-gray-700"><Table className="w-3.5 h-3.5" /></button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">段落</div>
       </div>

       {/* Styles Group */}
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-1.5">
             <div className="h-11 w-48 bg-[#f8f9fa] border border-gray-200 rounded flex overflow-hidden">
                <button className="flex-1 bg-white border-r border-gray-100 flex flex-col items-center justify-center hover:bg-white transition-all">
                   <span className="text-[11px] font-medium text-gray-500">正文</span>
                </button>
                <button className="flex-1 bg-white flex flex-col items-center justify-center hover:bg-gray-50 transition-all border-r border-gray-100">
                   <span className="text-[12px] font-black text-gray-800">标题 1</span>
                </button>
                <div className="w-5 flex flex-col border-l border-gray-100">
                   <button className="flex-1 hover:bg-gray-200 flex items-center justify-center"><ChevronUp className="w-2 h-2" /></button>
                   <button className="flex-1 hover:bg-gray-200 flex items-center justify-center border-t border-gray-100"><ChevronDown className="w-2 h-2" /></button>
                </div>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90 pt-0.5">样式</div>
       </div>

       {/* Editing Group */}
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-3">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <Search className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">查找替换</span>
                   <ChevronDown className="w-2 h-2" />
                </div>
             </button>
             <div className="flex flex-col justify-center gap-1">
                <button className="px-1.5 py-0.5 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[10px] text-gray-700"><MousePointer2 className="w-3 h-3" /> 选择</button>
                <button className="px-1.5 py-0.5 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[10px] text-gray-700"><Languages className="w-3 h-3" /> 翻译</button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">编辑</div>
       </div>

       {/* AI & Layout Group */}
       <div className="flex flex-col items-center h-full px-4 py-1 bg-primary/[0.02]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center justify-center px-1 hover:bg-white rounded transition-all text-primary group">
                <div className="p-1 bg-white border border-primary rounded-lg shadow-sm group-hover:scale-105 transition-all">
                   <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-black mt-1">AI 排版</span>
             </button>
             <div className="flex flex-col justify-center gap-1">
                <button className="px-1.5 py-0.5 hover:bg-white rounded flex items-center gap-2 text-[10px] font-black text-gray-700">文字排版</button>
                <button className="px-1.5 py-0.5 hover:bg-white rounded flex items-center gap-2 text-[10px] font-black text-gray-700">排列</button>
             </div>
          </div>
          <div className="text-[9px] text-primary font-black scale-90 tracking-widest">排版工具</div>
       </div>
    </>
  );

  const renderInsertRibbon = () => (
    <div className="flex items-center h-full gap-0 px-2 animate-in fade-in slide-in-from-left-2 duration-300">
       <div className="flex flex-col items-center h-full px-2 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-3">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <FilePlus className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">空白页</span>
             </button>
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <LayoutTemplate className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">分页符</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">页面</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-3">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <Table className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">表格</span>
                   <ChevronDown className="w-2 h-2" />
                </div>
             </button>
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <ImagePlus className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">图片</span>
                   <ChevronDown className="w-2 h-2" />
                </div>
             </button>
             <div className="flex flex-col justify-center gap-1">
                <button className="px-1.5 py-0.5 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[9px] text-gray-700"><Shapes className="w-3.5 h-3.5" /> 形状</button>
                <button className="px-1.5 py-0.5 hover:bg-[#f2f3f5] rounded flex items-center gap-1 text-[9px] text-gray-700"><Puzzle className="w-3.5 h-3.5" /> 智能图形</button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">插图</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <Globe className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">附加组件</span>
             </button>
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <LinkIcon className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">超链接</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">链接</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-2 max-w-[320px] overflow-x-auto no-scrollbar">
             {blockTypes.slice(3, 11).map((type) => (
               <button 
                 key={type.type}
                 onClick={() => { addBlock(type.type); setActiveRibbonTab('开始'); }}
                 className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all min-w-[48px]"
               >
                  <type.icon className="w-5 h-5 text-gray-700" />
                  <span className="text-[9px] mt-0.5 font-medium text-gray-600 truncate w-full text-center px-1">{type.label}</span>
               </button>
             ))}
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">媒体与互动</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <TypeIcon className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">艺术字</span>
             </button>
             <button className="flex flex-col items-center justify-center p-1 hover:bg-[#f2f3f5] rounded transition-all">
                <FileCode className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] mt-0.5 font-medium text-gray-600">公式</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">文本与符号</div>
       </div>
    </div>
  );

  const renderPageRibbon = () => (
    <div className="flex items-center h-full gap-0 px-2 animate-in fade-in slide-in-from-left-2 duration-300">
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <Square className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">页边距</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <div className="flex flex-col gap-0.5 text-[9px] text-gray-500">
                <div className="flex items-center gap-1">上: <div className="w-10 bg-gray-50 border rounded px-1 flex items-center justify-between text-[8px]">2.54 <ChevronUp className="w-2 h-2 text-gray-400" /></div></div>
                <div className="flex items-center gap-1">左: <div className="w-10 bg-gray-50 border rounded px-1 flex items-center justify-between text-[8px]">3.18 <ChevronUp className="w-2 h-2 text-gray-400" /></div></div>
             </div>
             <button className="flex flex-col items-center gap-1 group">
                <RotateCw className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">纸张方向</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Maximize className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">纸张大小</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <ColumnsIcon className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">分栏</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <ArrowRightLeft className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">文字方向</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">页面设置</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <BorderAll className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">页面边框</span>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Pipette className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">背景</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Stamp className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">水印</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">页面背景</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-3">
             <button className="flex flex-col items-center gap-1 group px-1">
                <FileLines className="w-5 h-5 text-gray-700 group-hover:text-primary" />
                <span className="text-[9px] font-medium text-gray-600">稿纸</span>
             </button>
             <button className="flex flex-col items-center gap-1 group px-1">
                <Hash className="w-5 h-5 text-gray-700 group-hover:text-primary" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">行号</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group px-1">
                <Layers className="w-5 h-5 text-gray-700 group-hover:text-primary" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">封面</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group px-1">
                <FilePlus className="w-5 h-5 text-gray-700 group-hover:text-primary" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">空白页</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">插页</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <Hash className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">页码</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Columns2 className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">页眉页脚</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">页眉页脚</div>
       </div>
    </div>
  );

  const renderReferenceRibbon = () => (
    <div className="flex items-center h-full gap-0 px-2 animate-in fade-in slide-in-from-left-2 duration-300">
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <BookOpen className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">目录</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-[9px] font-medium text-primary">插入 AI 目录</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <RotateCw className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">更新目录</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">目录</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <FileCheck className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">插入脚注</span>
             </button>
             <div className="flex flex-col justify-center gap-0.5">
                <button className="flex items-center gap-1 text-[8px] text-gray-500 hover:text-primary"><Plus className="w-2.5 h-2.5" /> 上一条脚注</button>
                <button className="flex items-center gap-1 text-[8px] text-gray-500 hover:text-primary"><Plus className="w-2.5 h-2.5 rotate-180" /> 下一条脚注</button>
             </div>
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <FileCheck className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">插入尾注</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">脚注及尾注</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <Search className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">题注</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <Grid className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">交叉引用</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-2 hover:bg-[#f2f3f5] rounded py-1 transition-all">
                <SendHorizontal className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">邮件合并</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">常用工具</div>
       </div>
    </div>
  );

  const renderReviewRibbon = () => (
    <div className="flex items-center h-full gap-0 px-2 animate-in fade-in slide-in-from-left-2 duration-300">
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <CheckCircle2 className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">拼写检查</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Scaling className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">比较</span>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <History className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">字数统计</span>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Sparkles className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-medium text-primary">AI 全文润色</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">校对</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <MessageSquare className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">插入批注</span>
             </button>
             <div className="flex flex-col justify-center gap-1">
                <button className="flex items-center gap-1 text-[8px] text-gray-400 hover:text-error transition-colors"><Trash2 className="w-3 h-3" /> 删除批注</button>
                <div className="flex items-center gap-1 text-[8px] text-gray-400 pointer-events-none opacity-50"><Undo2 className="w-3 h-3" /> 上一条/下一条</div>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">批注</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group px-1">
                <PenTool className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">修订</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group px-1">
                <Eye className="w-5 h-5 text-gray-700" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">接受</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group px-1">
                <AlertCircle className="w-5 h-5 text-gray-400" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">拒绝</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">修订</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <Languages className="w-5 h-5 text-gray-700 transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">翻译</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <FileSignature className="w-5 h-5 text-gray-700 transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">限制编辑</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">保护</div>
       </div>
    </div>
  );

  const renderViewRibbon = () => (
    <div className="flex items-center h-full gap-0 px-2 animate-in fade-in slide-in-from-left-2 duration-300">
       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 px-1 group">
                <Maximize className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">全屏显示</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-1 group">
                <PenTool className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">写作模式</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-2 bg-primary/5 border border-primary/20 rounded shadow-sm group">
                <Layout className="w-5 h-5 text-primary transition-colors" />
                <span className="text-[9px] font-bold text-primary">页面视图</span>
             </button>
             <button className="flex flex-col items-center gap-1 px-1 group">
                <BookType className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">阅读板式</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">视图</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <LayoutGrid className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">导航窗格</span>
                   <ChevronDown className="w-2 h-2 ml-0.5" />
                </div>
             </button>
             <div className="flex flex-col justify-center gap-1.5 ml-2">
                <label className="flex items-center gap-1.5 text-[9px] text-gray-600 cursor-pointer"><input type="checkbox" checked readOnly className="w-2.5 h-2.5" /> 标尺</label>
                <label className="flex items-center gap-1.5 text-[9px] text-gray-600 cursor-pointer"><input type="checkbox" className="w-2.5 h-2.5" /> 网格线</label>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">显示</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1 border-r border-[#f0f0f0]">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <ZoomIn className="w-5 h-5 text-gray-700" />
                <span className="text-[9px] font-medium text-gray-600">显示比例</span>
             </button>
             <div className="flex flex-col justify-center gap-1.5 text-[9px] text-gray-500">
                <button className="flex items-center gap-1 hover:text-primary transition-colors"><FileText className="w-3 h-3" /> 100%</button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors"><FileText className="w-3 h-3" /> 单页</button>
             </div>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">显示比例</div>
       </div>

       <div className="flex flex-col items-center h-full px-3 py-1">
          <div className="flex-1 flex items-center gap-4">
             <button className="flex flex-col items-center gap-1 group">
                <Copy className="w-5 h-5 text-gray-700 transition-colors" />
                <div className="flex items-center">
                   <span className="text-[9px] font-medium text-gray-600">新建窗口</span>
                </div>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <Split className="w-5 h-5 text-gray-700 transition-colors" />
                <span className="text-[9px] font-medium text-gray-600">拆分窗口</span>
             </button>
          </div>
          <div className="text-[9px] text-gray-400 font-medium scale-90">窗口</div>
       </div>
    </div>
  );

  const renderRibbon = () => {
    switch (activeRibbonTab) {
      case '开始':
        return renderHomeRibbon();
      case '插入':
        return renderInsertRibbon();
      case '页面':
        return renderPageRibbon();
      case '引用':
        return renderReferenceRibbon();
      case '审阅':
        return renderReviewRibbon();
      case '视图':
        return renderViewRibbon();
      default:
        return (
          <div className="flex-1 flex items-center justify-center gap-3 text-gray-400">
             <Atom className="w-5 h-5 animate-spin-slow" />
             <span className="text-[11px] font-bold tracking-widest uppercase opacity-60">功能模块正在构建中...</span>
          </div>
        );
    }
  };

  // Mock Blocks
  const [blocks, setBlocks] = useState([
    { id: 'b1', type: 'title', content: { text: '平台流量的分发逻辑' }, difficulty: 'basic' },
    { id: 'b2', type: 'text', content: { text: '在本章节中，我们将深入探讨短视频平台是如何通过算法将内容精准推送给目标用户的。流量池理论是所有分发系统的核心...' }, difficulty: 'basic' },
    { id: 'b3', type: 'image', content: { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000' }, title: '算法分发路径示意图' },
    { id: 'b4', type: 'ai-chat', content: { prompt: '由于算法模型不断更新，如果你对最新的去中心化分发有疑问，可以询问 AI 助手。' }, title: '算法答疑助手' },
  ]);

  const updateBlockContent = (id: string, text: string) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, content: { ...b.content, text } } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  const copyBlock = (block: any) => {
    const newBlock = { ...block, id: Math.random().toString(36).substr(2, 9) };
    setBlocks(prev => [...prev, newBlock]);
  };

  const addBlock = (type: any) => {
    const newBlock = { 
      id: Math.random().toString(36).substr(2, 9), 
      type, 
      content: type === 'text' ? { text: '' } : { text: '新内容' },
      title: type === 'text' ? '' : '新区块'
    };
    setBlocks(prev => [...prev, newBlock]);
    setSelectedBlockId(newBlock.id);
  };

  const addNewBlockAt = (index: number, type: string = 'text') => {
    const newBlock = { 
      id: Math.random().toString(36).substr(2, 9), 
      type, 
      content: { text: '' },
      title: ''
    };
    const newBlocks = [...blocks];
    newBlocks.splice(index + 1, 0, newBlock);
    setBlocks(newBlocks);
    setSelectedBlockId(newBlock.id);
    return newBlock.id;
  };

  const handleTextKeyDown = (e: React.KeyboardEvent, block: any) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const index = blocks.findIndex(b => b.id === block.id);
      addNewBlockAt(index);
    }
    
    if (e.key === 'Backspace' && (e.currentTarget as HTMLElement).innerText === '') {
      const index = blocks.findIndex(b => b.id === block.id);
      if (index > 0) {
        e.preventDefault();
        deleteBlock(block.id);
        const prevBlock = blocks[index - 1];
        setSelectedBlockId(prevBlock.id);
      }
    }
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Only trigger if clicking on the paper directly, not sub-elements
    if (e.target === e.currentTarget) {
      if (blocks.length === 0) {
        addBlock('text');
      } else {
        const lastBlock = blocks[blocks.length - 1];
        if (lastBlock.type === 'text' && lastBlock.content.text === '') {
          setSelectedBlockId(lastBlock.id);
        } else if (lastBlock.type !== 'text') {
          addBlock('text');
        }
      }
    }
  };

  const blockTypes = [
    { type: 'title', label: '标题', icon: Type },
    { type: 'text', label: '正文', icon: FileText },
    { type: 'image', label: '图片', icon: ImageIcon },
    { type: 'video', label: '视频', icon: Film },
    { type: 'audio', label: '音频', icon: Music },
    { type: 'ppt', label: 'PPT', icon: Layout },
    { type: 'attachment', label: '附件', icon: Download },
    { type: 'question', label: '习题', icon: HelpCircle },
    { type: 'discussion', label: '讨论', icon: MessageSquare },
    { type: 'training', label: '实训', icon: Zap },
    { type: 'ai-chat', label: 'AI对话', icon: Sparkles },
    { type: '3d', label: '3D/WebGL', icon: Box },
    { type: 'tips', label: '提示', icon: AlertCircle },
    { type: 'glossary', label: '名词解释', icon: GlossaryIcon },
  ];

  return (
    <div className="fixed inset-0 bg-[#F0F2F5] flex flex-col z-[100] overflow-hidden font-sans">
      {/* 1. Integrated BEM Office Ribbon & Title Bar */}
      <header className="bg-white border-b border-[#e1e2e4] shrink-0 z-[110] shadow-sm">
         {/* Topmost Tab Bar (Authentic BEM Office Style) */}
         <div className="h-8 bg-[#F0F2F5] flex items-center justify-between px-2 gap-2">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
               <div className="px-2 py-1 flex items-center gap-1 text-primary">
                  <div className="w-5 h-5 bg-primary text-white text-[10px] flex items-center justify-center rounded font-bold">B</div>
                  <span className="text-[10px] font-bold whitespace-nowrap">BEM Office</span>
               </div>
               <div className="flex items-center">
                  <div className="px-4 py-1.5 bg-white rounded-t-md text-[10px] font-bold border-t border-x border-[#e1e2e4] flex items-center gap-2">
                     <FileText className="w-3 h-3 text-primary" />
                     <span>短视频运营实务.docx</span>
                     <button className="hover:bg-gray-100 p-0.5 rounded"><Plus className="w-2.5 h-2.5 rotate-45" /></button>
                  </div>
               </div>
            </div>
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-1 text-[10px] font-bold text-gray-600 px-2 py-0.5 bg-gray-200/50 rounded hover:bg-gray-200">
                  <ChevronUp className="w-3 h-3" /> 升级
               </button>
               <div className="w-6 h-6 rounded-full bg-gray-200 border border-white" />
            </div>
         </div>

         {/* Secondary Menu Bar */}
         <div className="h-9 flex items-center justify-between px-3 border-b border-[#f0f0f0]">
            <div className="flex items-center gap-1">
               <button 
                 onClick={() => navigate(-1)}
                 className="flex items-center gap-1 px-2 py-1 hover:bg-gray-100 rounded text-gray-600 transition-all mr-2"
               >
                 <ChevronLeft className="w-4 h-4" />
                 <span className="text-[11px] font-bold">返回</span>
               </button>
               <div className="w-px h-4 bg-gray-200 mx-1" />
               <button className="p-1.5 hover:bg-gray-100 rounded group"><ChevronDown className="w-3.5 h-3.5 text-gray-500" /></button>
               <div className="flex items-center gap-0.5 mx-1">
                  {['文件', '保存', '撤销', '重做', '打印'].map((item, i) => (
                    <button key={item} className="p-1.5 hover:bg-gray-100 rounded text-gray-600 transition-all">
                       {i === 0 ? <span className="text-[11px] font-bold px-1">文件</span> : 
                        i === 1 ? <Save className="w-3.5 h-3.5" /> :
                        i === 2 ? <Undo2 className="w-3.5 h-3.5" /> :
                        i === 3 ? <Redo2 className="w-3.5 h-3.5" /> :
                        <Printer className="w-3.5 h-3.5" />}
                    </button>
                  ))}
               </div>
               <div className="w-px h-4 bg-gray-200 mx-1" />
               <div className="flex items-center gap-1">
                  {['开始', '插入', '页面', '引用', '审阅', '视图', '工具', '协作'].map((tab) => (
                    <button key={tab} 
                      onClick={() => setActiveRibbonTab(tab)}
                      className={cn(
                        "px-3 py-1.5 text-[11px] font-bold rounded transition-all border-b-2",
                        activeRibbonTab === tab ? "text-primary border-primary bg-primary/5" : "text-gray-600 border-transparent hover:text-gray-900"
                    )}>
                       {tab}
                    </button>
                  ))}
                  <button 
                    onClick={() => setIsAICreationOpen(!isAICreationOpen)}
                    className={cn(
                      "px-3 py-1.5 text-[11px] font-bold rounded transition-all flex items-center gap-1 ml-1 border-b-2",
                      isAICreationOpen ? "text-primary border-primary" : "text-gray-600 border-transparent hover:text-gray-900"
                    )}
                  >
                     <div className="p-0.5 rounded-full border border-primary">
                        <Sparkles className="w-3 h-3 text-primary" />
                     </div>
                     AI 创作
                  </button>
               </div>
            </div>

            <div className="flex items-center gap-2">
               <div className="flex items-center gap-1.5 px-2 py-0.5 bg-success/5 rounded border border-success/10 mr-1">
                  <div className="w-1 h-1 bg-success rounded-full" />
                  <span className="text-[10px] text-success font-medium">已自动保存</span>
               </div>
               <button 
                 onClick={() => {
                   alert('保存成功');
                 }}
                 className="flex items-center gap-1.5 px-3 py-1 border border-outline-variant rounded-md text-[11px] font-bold hover:bg-surface-container transition-all"
               >
                  <Save className="w-3.5 h-3.5 text-on-surface-variant" />
                  保存
               </button>
               <button 
                 onClick={() => setIsCollaborationModalOpen(true)}
                 className="flex items-center gap-1.5 px-3 py-1 bg-primary text-white rounded-md text-[11px] font-bold hover:opacity-90 shadow-sm transition-all"
               >
                  <Users className="w-3.5 h-3.5" />
                  协作
               </button>
            </div>
         </div>

         {/* Tool Ribbon Area */}
         <div className="h-[72px] flex items-stretch px-2 gap-0 overflow-x-auto no-scrollbar bg-white border-b border-[#e1e2e4]">
             {renderRibbon()}
         </div>
      </header>

      {/* Sync Notification Banner */}
      {showSyncNotice && syncUser && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="bg-primary text-white flex items-center justify-between px-6 py-1.5 z-50 text-[11px] font-bold"
        >
          <div className="flex items-center gap-3">
             <Users className="w-4 h-4" />
             <p>
                正在协作: <span className="underline">{syncUser.name}</span> 正在更新段落 ({syncUser.at})
             </p>
          </div>
          <div className="flex items-center gap-3">
             <button 
               onClick={() => setShowSyncNotice(false)}
               className="text-[10px] font-black uppercase tracking-widest text-white/80 hover:text-white transition-all"
             >
                对比差异
             </button>
             <button 
               onClick={() => {
                 setShowSyncNotice(false);
                 alert('正在同步 王教授 的更新...');
               }}
               className="px-3 py-1 bg-white text-primary text-[10px] font-black uppercase tracking-widest rounded shadow-sm hover:bg-gray-50"
             >
                立即同步
             </button>
             <button onClick={() => setShowSyncNotice(false)} className="p-1 hover:bg-white/20 rounded">
                <Plus className="w-4 h-4 rotate-45" />
             </button>
          </div>
        </motion.div>
      )}

      <div className="flex-1 flex overflow-hidden">
        {/* 2. Left Structure Tree / Catalog */}
        <aside className="w-56 bg-white border-r border-[#e1e2e4] flex flex-col shrink-0">
           <div className="flex border-b border-[#e1e2e4] overflow-x-auto no-scrollbar">
              {['目录', '章节', '书签', '查找和替换'].map((tab, i) => (
                <button key={tab} className={cn(
                  "px-3 py-2 text-[10px] font-bold transition-all whitespace-nowrap",
                  i === 0 ? "text-primary border-b-2 border-primary" : "text-gray-500 hover:text-gray-700"
                )}>{tab}</button>
              ))}
           </div>
           <div className="p-2 flex items-center justify-between border-b border-gray-50">
              <div className="flex items-center gap-0.5">
                 <button className="p-1 hover:bg-gray-100 rounded border border-gray-200"><ChevronDown className="w-3 h-3" /></button>
                 <button className="p-1 hover:bg-gray-100 rounded border border-gray-200"><ChevronUp className="w-3 h-3" /></button>
                 <button className="p-1 hover:bg-gray-100 rounded border border-gray-200"><Plus className="w-3 h-3 text-primary" /></button>
                 <button className="p-1 hover:bg-gray-100 rounded border border-gray-200 text-gray-400">
                    <div className="w-3 h-[2px] bg-gray-300" />
                 </button>
              </div>
              <button className="px-2 py-0.5 bg-[#f5f6f7] border border-gray-200 text-gray-600 text-[10px] font-medium rounded-full flex items-center gap-1 hover:bg-gray-200 transition-all">
                 <Sparkles className="w-2.5 h-2.5 text-orange-400" />
                 智能识别目录
              </button>
           </div>
           <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {chapters.map(ch => (
                <div key={ch.id} className={cn(
                  "p-2 rounded hover:bg-gray-50 text-[12px] flex items-center gap-2 group cursor-pointer transition-all",
                  ch.level === 'chapter' ? "font-bold text-gray-800" : "pl-6 text-gray-600"
                )}>
                   {ch.level === 'chapter' ? (
                     <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                   ) : (
                     <FileText className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary" />
                   )}
                   <span className="flex-1 truncate">{ch.title}</span>
                </div>
              ))}
           </div>
        </aside>

        {/* 3. Middle Content Canvas */}
        <main 
          className="flex-1 bg-[#F0F2F5] overflow-y-auto pt-8 pb-20 px-6 scroll-smooth relative"
          onClick={() => { setSelectedBlockId(null); setSelectionRect(null); }}
        >
           {/* Floating AI Shortcut Context Menu */}
           <AnimatePresence>
              {selectedBlockId && selectionRect && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  style={{ top: Math.max(150, selectionRect.top), left: selectionRect.left - 200 }}
                  className="fixed z-[200] bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-200 p-1.5 flex items-center gap-1 overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                   <div className="flex items-center gap-0.5 border-r border-gray-200 pr-1.5 mr-1.5">
                      <button className="p-1.5 hover:bg-gray-100 rounded transition-all"><Copy className="w-3.5 h-3.5 text-gray-600" /></button>
                      <button className="p-1.5 hover:bg-gray-100 rounded transition-all text-error"><Eraser className="w-3.5 h-3.5" /></button>
                      <div className="w-px h-3 bg-gray-200 mx-1" />
                      <button onClick={() => setIsBold(!isBold)} className={cn("p-1.5 rounded transition-all", isBold ? "bg-primary/10 text-primary" : "hover:bg-gray-100")}><Bold className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 hover:bg-gray-100 rounded transition-all"><Highlighter className="w-3.5 h-3.5 text-orange-500" /></button>
                   </div>
                   <div className="flex items-center gap-1 px-1 bg-primary/5 rounded-lg border border-primary/10">
                      <button className="flex items-center gap-1.5 px-2 py-1.5 hover:bg-primary/10 rounded-md transition-all">
                         <Sparkles className="w-3.5 h-3.5 text-primary" />
                         <span className="text-[10px] font-black text-primary uppercase tracking-tighter">AI 解释</span>
                      </button>
                      <button className="flex items-center gap-1.5 px-2 py-1.5 hover:bg-primary/10 rounded-md transition-all">
                         <Wand2 className="w-3.5 h-3.5 text-primary" />
                         <span className="text-[10px] font-black text-primary uppercase tracking-tighter">快速润色</span>
                      </button>
                      <button className="flex items-center gap-1.5 px-2 py-1.5 hover:bg-primary/10 rounded-md transition-all">
                         <Languages className="w-3.5 h-3.5 text-primary" />
                         <span className="text-[10px] font-black text-primary uppercase tracking-tighter">翻译</span>
                      </button>
                   </div>
                   <button className="ml-1 p-1.5 hover:bg-gray-100 rounded transition-all"><MoreVertical className="w-4 h-4 text-gray-400" /></button>
                </motion.div>
              )}
           </AnimatePresence>

           {/* Document Paper Container */}
           <div 
             className="mx-auto bg-white shadow-2xl rounded-sm transition-all duration-300 relative group/paper cursor-text"
             style={{ 
               width: `${zoom}%`, 
               maxWidth: '850px',
               minHeight: '1100px',
               padding: '40px 60px' 
             }}
           >
              {/* AI Creation Overlay (from screenshot) */}
              <AnimatePresence>
                 {isAICreationOpen && (
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: 20 }}
                     className="absolute inset-x-12 top-24 z-[150] pointer-events-auto"
                     onClick={(e) => e.stopPropagation()}
                   >
                      <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden">
                         {/* Input Area */}
                         <div className="p-4 border-b border-gray-50 bg-white">
                            <div className="flex items-start gap-3">
                               <div className="mt-1">
                                  <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 cursor-pointer transition-all">
                                     <Plus className="w-5 h-5" />
                                  </div>
                               </div>
                               <div className="flex-1 min-h-[48px] flex items-center">
                                  <textarea
                                    value={aiInputValue}
                                    onChange={(e) => setAiInputValue(e.target.value)}
                                    placeholder="请选择或输入指令，如：写一份视频广告脚本"
                                    className="w-full bg-transparent border-none focus:ring-0 text-[15px] text-gray-800 placeholder-gray-400 resize-none py-1 h-auto outline-none"
                                    rows={1}
                                  />
                               </div>
                               <div className="flex items-center gap-2 pt-1">
                                  <button 
                                    onClick={() => setIsDeepThinking(!isDeepThinking)}
                                    className={cn(
                                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all",
                                      isDeepThinking ? "bg-primary/10 text-primary border border-primary/20" : "bg-[#f5f6f7] text-gray-600 hover:bg-gray-200"
                                    )}
                                  >
                                     <Atom className="w-4 h-4" />
                                     深度思考
                                  </button>
                                  <button className={cn(
                                    "p-1.5 rounded-full transition-all",
                                    aiInputValue ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                                  )}>
                                     <SendHorizontal className="w-5 h-5" />
                                  </button>
                               </div>
                            </div>
                         </div>

                         {/* Suggested Creation Menu */}
                         <div className="p-2 max-h-[400px] overflow-y-auto bg-white">
                            <div className="px-3 py-2 text-[12px] font-medium text-gray-400">辅助创作</div>
                            {[
                              { label: '头脑风暴', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '工作周报', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '产品说明书', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '推广文案', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '营销方案', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '项目总结', icon: <Sparkles className="w-4 h-4" /> },
                              { label: '更多', icon: <ChevronRight className="w-4 h-4" />, isMore: true },
                            ].map((item, idx) => (
                              <button 
                                key={idx}
                                className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-gray-50 rounded-lg text-gray-700 transition-all text-sm group"
                              >
                                 <div className="flex items-center gap-3">
                                    <div className="text-gray-400 group-hover:text-primary transition-colors">
                                       {item.icon}
                                    </div>
                                    <span className="font-medium">{item.label}</span>
                                 </div>
                                 {item.isMore && <ChevronRight className="w-4 h-4 text-gray-400" />}
                              </button>
                            ))}
                            
                            <div className="h-px bg-gray-100 my-1 mx-3" />
                            
                            <button className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg text-gray-700 transition-all text-sm group">
                               <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-primary" />
                               <span className="font-medium">生成图片</span>
                            </button>
                            <button className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg text-gray-700 transition-all text-sm group">
                               <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-primary" />
                               <span className="font-medium">生成表格</span>
                            </button>
                         </div>
                      </div>
                   </motion.div>
                 )}
              </AnimatePresence>
              {/* Header area */}
              <div className="absolute top-8 inset-x-[60px] border-b border-[#e1e2e4]/30 flex items-center justify-between pb-2 opacity-40 group-hover/paper:opacity-80 transition-all">
                  <span className="text-[10px] font-bold text-gray-500">数字教材在线编辑器 - 内部审阅版</span>
                  <span className="text-[10px] font-bold text-gray-500">{textbook.title}</span>
              </div>

              <div className="space-y-4 pt-12 min-h-[900px]" onClick={handleCanvasClick}>
                <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="space-y-6">
                   {blocks.map(block => (
                     <Reorder.Item 
                       key={block.id} 
                       value={block}
                       onClick={(e) => { e.stopPropagation(); handleBlockClick(e, block.id); }}
                       className={cn(
                         "relative group/block transition-all p-2 rounded-lg cursor-text",
                         selectedBlockId === block.id ? "ring-2 ring-primary/10 bg-primary/[0.01]" : "hover:bg-primary/[0.01]"
                       )}
                     >
                        <div className="absolute -left-10 top-2 opacity-0 group-hover/block:opacity-100 transition-all cursor-grab active:cursor-grabbing p-1 border border-outline-variant rounded bg-white shadow-sm">
                           <GripVertical className="w-4 h-4 text-outline" />
                        </div>
                        
                        {/* Inline AI Hint */}
                        {selectedBlockId === block.id && block.type === 'text' && (
                          <div className="absolute -top-6 left-0 flex items-center gap-2 opacity-60">
                             <span className="text-[10px] text-gray-400">连续按下两次 <span className="p-0.5 bg-gray-100 rounded text-[9px]">⌘</span> 键唤起 BEM AI，或使用</span>
                             <button className="flex items-center gap-1 text-[10px] text-primary font-bold hover:opacity-80">
                                <Sparkles className="w-3 h-3" /> AI 帮我写
                             </button>
                          </div>
                        )}

                        <div className="absolute -right-10 top-0 flex flex-col gap-1 opacity-0 group-hover/block:opacity-100 transition-all">
                           <button 
                             onClick={(e) => { e.stopPropagation(); deleteBlock(block.id); }}
                             className="p-1.5 bg-white border border-[#e1e2e4] rounded shadow-sm hover:text-error transition-all"
                           >
                              <Trash2 className="w-3.5 h-3.5" />
                           </button>
                           <button 
                             onClick={(e) => { e.stopPropagation(); copyBlock(block); }}
                             className="p-1.5 bg-white border border-[#e1e2e4] rounded shadow-sm hover:text-primary transition-all"
                           >
                              <Copy className="w-3.5 h-3.5" />
                           </button>
                        </div>
   
                        <div style={{ textAlign: textAlign as any, fontSize: `${fontSize}px`, fontFamily, fontStyle: isItalic ? 'italic' : 'normal', textDecoration: isUnderline ? 'underline' : 'none' }}>
                          {block.type === 'title' && (
                            <h1 
                              contentEditable
                              suppressContentEditableWarning
                              onBlur={(e) => updateBlockContent(block.id, e.currentTarget.innerText)}
                              onKeyDown={(e) => handleTextKeyDown(e, block)}
                              className={cn(
                                "outline-none font-black text-gray-900 leading-tight tracking-tight", 
                                isBold && "font-black"
                              )} 
                              style={{ fontSize: '2.5em' }}
                            >
                              {block.content.text}
                            </h1>
                          )}
                          {block.type === 'text' && (
                            <div 
                              contentEditable
                              suppressContentEditableWarning
                              onBlur={(e) => updateBlockContent(block.id, e.currentTarget.innerText)}
                              onKeyDown={(e) => handleTextKeyDown(e, block)}
                              className="outline-none text-gray-700 leading-relaxed text-base min-h-[1.5em] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-300"
                              data-placeholder="输入内容..."
                            >
                              {block.content.text}
                            </div>
                          )}
                          {block.type === 'image' && (
                            <div className="space-y-3 my-4 text-center">
                               <img src={block.content.url} className="mx-auto h-auto rounded shadow-lg border border-[#e1e2e4]" alt="content" />
                               {block.title && <p className="text-center text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">{block.title}</p>}
                            </div>
                          )}
                          {block.type === 'ai-chat' && (
                            <div className="bg-gradient-to-br from-primary/[0.03] to-tertiary/[0.03] border border-primary/20 rounded-2xl p-6 flex gap-4 my-6">
                               <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                                  <Sparkles className="w-5 h-5" />
                               </div>
                               <div className="space-y-2 text-left">
                                  <h4 className="text-sm font-black uppercase tracking-widest text-primary">{block.title}</h4>
                                  <p className="text-sm text-gray-600 leading-relaxed font-normal">{block.content.prompt}</p>
                                  <div className="pt-2">
                                     <button className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-primary text-white rounded shadow-sm">AI 互动演示</button>
                                  </div>
                               </div>
                            </div>
                          )}
                        </div>
                     </Reorder.Item>
                   ))}
                </Reorder.Group>

                {/* Page Divider */}
                <div className="pt-24 pb-12 flex items-center justify-center">
                   <div className="h-px w-24 bg-gray-200" />
                   <div className="mx-4 w-2 h-2 rounded-full border border-gray-300" />
                   <div className="h-px w-24 bg-gray-200" />
                </div>
              </div>

              {/* Footer area */}
              <div className="absolute bottom-8 inset-x-[60px] border-t border-[#e1e2e4]/30 flex items-center justify-between pt-2 opacity-40">
                  <span className="text-[10px] font-bold text-gray-500">第 1 页 / 共 4 页</span>
                  <span className="text-[10px] font-bold text-gray-500">北京教育出版社 (2024 版)</span>
              </div>
           </div>

           {/* Authentic BEM Bottom Status Bar */}
           <div className="fixed bottom-0 inset-x-0 h-6 bg-[#f5f6f7] border-t border-[#e1e2e4] flex items-center justify-between px-3 z-[120]">
              <div className="flex items-center gap-4 h-full">
                 <div className="text-[10px] text-gray-600 hover:bg-gray-200 h-full px-2 flex items-center cursor-pointer transition-all">页面: 1/1</div>
                 <div className="text-[10px] text-gray-600 hover:bg-gray-200 h-full px-2 flex items-center cursor-pointer transition-all">字数: {blocks.reduce((acc, b) => acc + (b.content?.text?.length || 0), 0)}</div>
                 <div className="text-[10px] text-gray-600 hover:bg-gray-200 h-full px-2 flex items-center cursor-pointer transition-all">拼写检查: 关闭</div>
                 <div className="text-[10px] text-gray-600 hover:bg-gray-200 h-full px-2 flex items-center cursor-pointer transition-all flex items-center gap-1">
                    <CheckCircle className="w-2.5 h-2.5" /> AI 校对
                 </div>
                 <div className="text-[10px] text-gray-600 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-success rounded-full" /> 本地备份已开启
                 </div>
              </div>

              <div className="flex items-center gap-0 h-full">
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><Eye className="w-3.5 h-3.5" /></button>
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><FileText className="w-3.5 h-3.5" /></button>
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><Globe className="w-3.5 h-3.5" /></button>
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><Zap className="w-3.5 h-3.5" /></button>
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><Search className="w-3.5 h-3.5" /></button>
                 <div className="w-px h-3 bg-gray-300 mx-2" />
                 <span className="text-[10px] text-gray-600 w-10 text-center">{zoom}%</span>
                 <div className="flex items-center gap-2 px-2">
                    <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="text-gray-400 hover:text-gray-600 transition-all text-xs font-bold">-</button>
                    <div className="w-24 h-1 bg-gray-300 rounded-full relative overflow-hidden">
                       <div className="absolute left-0 top-0 bottom-0 bg-gray-500" style={{ width: `${(zoom - 50) / 100 * 100}%` }} />
                    </div>
                    <button onClick={() => setZoom(Math.min(150, zoom + 10))} className="text-gray-400 hover:text-gray-600 transition-all text-xs font-bold">+</button>
                 </div>
                 <button className="h-full px-2 hover:bg-gray-200 text-gray-500 transition-all"><Maximize2 className="w-3.5 h-3.5" /></button>
              </div>
           </div>
        </main>

        {/* 4. Right Attribute Sidebar / AI Copilot */}
        <AnimatePresence>
          {isAiSidebarOpen ? (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 288, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="bg-white border-l border-[#e1e2e4] flex flex-col shrink-0 overflow-hidden relative shadow-[-10px_0_20px_rgba(0,0,0,0.02)]"
            >
               <div className="h-12 border-b border-[#f0f2f5] flex items-center justify-between px-4 bg-white shrink-0">
                  <div className="flex items-center gap-2">
                     <div className="p-1 bg-primary/10 rounded-lg">
                        <Sparkles className="w-4 h-4 text-primary" />
                     </div>
                     <span className="text-xs font-bold text-gray-800 tracking-tight">AI 创作助手</span>
                  </div>
                  <button 
                    onClick={() => setIsAiSidebarOpen(false)}
                    className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-all"
                  >
                     <Minimize2 className="w-4 h-4" />
                  </button>
               </div>
               
               <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8F9FB]">
                  {chatMessages.map((msg, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={i} 
                      className={cn(
                        "flex gap-2 max-w-[90%]",
                        msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                      )}
                    >
                       <div className={cn(
                         "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 shadow-sm",
                         msg.role === 'ai' ? "bg-primary text-white" : "bg-gray-200 text-gray-500"
                       )}>
                          {msg.role === 'ai' ? <Sparkles className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                       </div>
                       <div className={cn(
                         "p-3 rounded-2xl text-[11px] leading-relaxed shadow-sm",
                         msg.role === 'ai' ? "bg-white text-gray-800 rounded-tl-none border border-gray-100" : "bg-primary text-white rounded-tr-none"
                       )}>
                          {msg.content}
                       </div>
                    </motion.div>
                  ))}
                  {isAiGenerating && (
                    <div className="flex gap-2">
                       <div className="w-6 h-6 rounded-lg bg-primary text-white flex items-center justify-center animate-pulse">
                          <Sparkles className="w-3.5 h-3.5" />
                       </div>
                       <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 flex gap-1">
                          <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce" />
                          <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                       </div>
                    </div>
                  )}
               </div>

               <div className="p-3 bg-white border-t border-[#f0f2f5]">
                  <div className="relative">
                     <textarea 
                       value={chatInput}
                       onChange={(e) => setChatInput(e.target.value)}
                       onKeyDown={(e) => {
                         if (e.key === 'Enter' && !e.shiftKey) {
                           e.preventDefault();
                           handleSendChatMessage();
                         }
                       }}
                       placeholder="问点什么..."
                       className="w-full bg-[#f5f6f7] border-none rounded-xl px-4 pt-3 pb-10 text-xs outline-none focus:ring-1 focus:ring-primary/20 resize-none min-h-[80px]"
                     />
                     <div className="absolute bottom-2 left-3 flex gap-2">
                        <button className="p-1 hover:bg-gray-200 rounded transition-all text-gray-400 hover:text-primary"><ImageIcon className="w-3.5 h-3.5" /></button>
                        <button className="p-1 hover:bg-gray-200 rounded transition-all text-gray-400 hover:text-primary"><Box className="w-3.5 h-3.5" /></button>
                        <button className="p-1 hover:bg-gray-200 rounded transition-all text-gray-400 hover:text-primary"><Zap className="w-3.5 h-3.5" /></button>
                     </div>
                     <button 
                       onClick={handleSendChatMessage}
                       disabled={!chatInput.trim() || isAiGenerating}
                       className={cn(
                         "absolute bottom-2 right-2 p-1.5 rounded-lg transition-all shadow-sm",
                         chatInput.trim() ? "bg-primary text-white hover:scale-105" : "bg-gray-100 text-gray-300"
                       )}
                     >
                        <SendHorizontal className="w-3.5 h-3.5" />
                     </button>
                  </div>
                  <p className="text-[9px] text-gray-400 text-center mt-2">AI 助手可能会产生错误信息，请核实重要内容</p>
               </div>
            </motion.aside>
          ) : (
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               className="fixed bottom-24 right-6 z-[150]"
            >
               <button 
                 onClick={() => setIsAiSidebarOpen(true)}
                 className="group relative w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border border-gray-100 hover:border-primary/50 transition-all hover:scale-110 active:scale-95"
               >
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 rounded-full transition-all" />
                  <div className="relative p-2 bg-primary rounded-full shadow-lg shadow-primary/20">
                     <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full border-2 border-white" />
                  <span className="absolute right-full mr-3 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none after:content-[''] after:absolute after:left-full after:top-1/2 after:-translate-y-1/2 after:border-4 after:border-transparent after:border-l-gray-900">
                    唤起 AI 助手
                  </span>
               </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Collaboration Modal */}
      <AnimatePresence>
        {isCollaborationModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm"
               onClick={() => setIsCollaborationModalOpen(false)}
             />
             <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="relative w-full max-w-md bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden border border-gray-100"
             >
                <div className="flex items-center justify-between px-5 pt-5 pb-3">
                   <h3 className="text-base font-bold text-gray-900">协作设置</h3>
                   <button 
                     onClick={() => setIsCollaborationModalOpen(false)}
                     className="p-1 hover:bg-gray-100 rounded-full transition-all"
                   >
                      <Plus className="w-5 h-5 text-gray-400 rotate-45" />
                   </button>
                </div>
                
                <div className="px-5 pb-6 space-y-6">
                   {/* Copy Link Section */}
                   <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">复制链接</label>
                      <div className="flex gap-2">
                         <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            <LinkIcon className="w-3.5 h-3.5 text-gray-400" />
                            <span className="text-xs text-gray-500 truncate select-all">https://bem.office.com/collab/7x9w2k</span>
                         </div>
                         <button 
                           onClick={() => alert('链接已复制到剪贴板')}
                           className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:opacity-90 transition-all flex items-center gap-2"
                         >
                            <Copy className="w-3.5 h-3.5" />
                            复制
                         </button>
                      </div>
                   </div>

                   {/* Invite Collaborators Section */}
                   <div className="space-y-3">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">邀请协助人员</label>
                      <div className="flex gap-2">
                         <input 
                           type="text" 
                           placeholder="输入邮箱或用户名" 
                           className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-primary transition-all"
                         />
                         <button className="px-4 py-2 border border-primary text-primary hover:bg-primary/5 text-xs font-bold rounded-lg transition-all flex items-center gap-2">
                            <UserPlus className="w-4 h-4" />
                            邀请
                         </button>
                      </div>
                      <div className="flex -space-x-2">
                         {collaborators.map((user, i) => (
                           <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm hover:scale-110 transition-all cursor-pointer">
                              <img src={user.avatar} alt={user.name} />
                           </div>
                         ))}
                         <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">+5</div>
                      </div>
                   </div>

                   {/* Permission Settings */}
                   <div className="space-y-3">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">编辑权限设置</label>
                      <div className="space-y-2">
                         {[
                           { label: '所有人均可编辑', desc: '任何拥有链接的人都可以编辑此内容', icon: Users },
                           { label: '仅限受邀者编辑', desc: '只有列出的协作者可以进行更改', icon: Globe },
                           { label: '仅限查看内容', desc: '链接仅供其他人员查看，不可编辑', icon: Eye }
                         ].map((item, i) => (
                           <button key={i} className={cn(
                             "w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left",
                             i === 1 ? "border-primary bg-primary/[0.02]" : "border-gray-100 hover:border-gray-200 bg-gray-50/30"
                           )}>
                              <div className={cn("mt-0.5 p-1.5 rounded-lg", i === 1 ? "bg-primary text-white" : "bg-gray-100 text-gray-400")}>
                                 <item.icon className="w-3.5 h-3.5" />
                              </div>
                              <div className="space-y-0.5">
                                 <p className={cn("text-xs font-bold", i === 1 ? "text-primary" : "text-gray-700")}>{item.label}</p>
                                 <p className="text-[10px] text-gray-400">{item.desc}</p>
                              </div>
                              {i === 1 && <CheckCircle2 className="w-4 h-4 text-primary ml-auto" />}
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="pt-2 border-t border-gray-50">
                      <button 
                        onClick={() => setIsCollaborationModalOpen(false)}
                        className="w-full py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black shadow-lg shadow-gray-200 transition-all"
                      >
                         完成配置
                      </button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
