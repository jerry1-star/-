export type TextbookStatus = 'draft' | 'pending' | 'published' | 'offline' | 'archived';
export type TextbookType = 'foundation' | 'core' | 'extension';
export type AcademicStage = 'vocational-mid' | 'vocational-high' | 'undergraduate' | 'continuing';

export interface Textbook {
  id: string;
  title: string;
  subtitle?: string;
  cover: string;
  status: TextbookStatus;
  type: TextbookType;
  subject: string;
  academicStage: AcademicStage;
  specialty?: string;
  tags: string[];
  description: string;
  version: string;
  updateTime: string;
  createTime: string;
  studentsCount: number;
  progress?: number;
  copyright?: string;
  publisher?: string;
  ownerId: string;
  ownerName: string;
  collaborators?: {
    userId: string;
    userName: string;
    role: 'editor' | 'viewer';
  }[];
  lastUpdateBy?: {
    userId: string;
    userName: string;
    at: string;
  };
  stats?: {
    avgReadRate: string;
    mediaCount: number;
    resourceCount: number;
    questionCount: number;
  };
}

export type ChapterLevel = 'chapter' | 'section' | 'unit' | 'project' | 'task';

export interface Chapter {
  id: string;
  textbookId: string;
  title: string;
  no: string;
  level: ChapterLevel;
  relatedKnowledgePoints: string[];
  isVisible: boolean;
  unlockRule: 'unlimited' | 'sequential' | 'conditional';
  summary?: string;
  children?: Chapter[];
  content?: EditorBlock[];
}

export type BlockType = 
  | 'title' | 'text' | 'image' | 'video' | 'audio' | 'ppt' | 'attachment' 
  | 'question' | 'discussion' | 'practice' | 'training' | 'ai-chat' 
  | '3d' | 'tips' | 'glossary';

export interface EditorBlock {
  id: string;
  type: BlockType;
  title?: string;
  content: any;
  knowledgePoints?: string[];
  difficulty?: 'basic' | 'advanced' | 'enhanced';
  presentation?: 'standard' | 'emphasis' | 'card' | 'double';
  enablePersonalization?: boolean;
}

export interface Version {
  id: string;
  textbookId: string;
  versionNo: string;
  notes: string;
  snapshotData?: string; // JSON string
  author: string; // createdBy
  date: string; // createdAt date component
  time: string; // createdAt time component
  publishedAt?: string;
  isCurrent?: boolean;
}

export interface StudentStats {
  id: string;
  name: string;
  studentId: string;
  progress: number;
  duration: string;
  accuracy: string;
  lastActive: string;
  status?: 'normal' | 'warning' | 'excellent';
}
