import { Textbook, Chapter, Version, StudentStats } from './types';

export const MOCK_TEXTBOOKS: Textbook[] = [
  {
    id: '1',
    title: '短视频运营实务',
    subtitle: '核心能力提升系列',
    cover: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'core',
    subject: '电子商务',
    academicStage: 'undergraduate',
    specialty: '网络与新媒体',
    version: 'V3.2.0',
    updateTime: '2024-04-20 14:30',
    createTime: '2023-09-01',
    studentsCount: 3582,
    tags: ['新媒体营销', '算法', '实战'],
    description: '本书深入剖析短视频平台的内容推荐算法、爆款逻辑与商业变现模式，是新媒体学子的必读之作。',
    ownerId: 'u1',
    ownerName: '周景瑞',
    collaborators: [
      { userId: 'u2', userName: '李志', role: 'editor' },
      { userId: 'u3', userName: '张帆', role: 'viewer' }
    ],
    stats: {
      avgReadRate: '82.1%',
      mediaCount: 156,
      resourceCount: 42,
      questionCount: 120
    }
  },
  {
    id: '2',
    title: '跨境电商实务与案例分析',
    subtitle: '国际贸易与电子商务系',
    cover: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'foundation',
    subject: '电子商务',
    academicStage: 'undergraduate',
    version: 'V2.1.0',
    updateTime: '2024-04-18 09:15',
    createTime: '2023-11-15',
    studentsCount: 1245,
    tags: ['跨境贸易', '案例实战'],
    description: '全面介绍跨境电商平台（Amazon, AliExpress）的运营规则、选品逻辑与国际物流体系。',
    ownerId: 'u1',
    ownerName: '周景瑞',
    collaborators: [
      { userId: 'u4', userName: '王教授', role: 'editor' }
    ],
    lastUpdateBy: {
      userId: 'u4',
      userName: '王教授',
      at: '2024-04-22 10:30'
    },
    progress: 65,
    stats: {
      avgReadRate: '68.4%',
      mediaCount: 89,
      resourceCount: 28,
      questionCount: 95
    }
  },
  {
    id: '4',
    title: '直播带货全攻略',
    subtitle: '新零售实战丛书',
    cover: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'extension',
    subject: '电子商务',
    academicStage: 'vocational-high',
    version: 'V1.0.2',
    updateTime: '2024-04-21 11:20',
    createTime: '2023-12-01',
    studentsCount: 2150,
    tags: ['直播运营', '话术提示'],
    description: '从直播间搭建到选品、脚本撰写、话术设计、投流优化的全链路直播带货教材。',
    ownerId: 'u1',
    ownerName: '周景瑞',
    collaborators: [],
    stats: {
      avgReadRate: '75.3%',
      mediaCount: 210,
      resourceCount: 15,
      questionCount: 60
    }
  },
  {
    id: '5',
    title: '电商大数据分析与应用',
    subtitle: '数据驱动决策',
    cover: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'core',
    subject: '电子商务',
    academicStage: 'undergraduate',
    version: 'V1.4.0',
    updateTime: '2024-04-23 10:00',
    createTime: '2024-01-10',
    studentsCount: 890,
    progress: 45,
    tags: ['大数据', '数据清洗', '决策模型'],
    description: '教授学生如何利用数据分析工具进行电商流量分析、转化路径优化与用户画像建模。',
    ownerId: 'u1',
    ownerName: '周景瑞',
    collaborators: [],
    stats: {
      avgReadRate: '45.2%',
      mediaCount: 45,
      resourceCount: 20,
      questionCount: 150
    }
  },
  {
    id: '6',
    title: '移动电子商务理论与实务',
    subtitle: '精品公开课教材',
    cover: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'foundation',
    subject: '电子商务',
    academicStage: 'vocational-high',
    version: 'V2.0.0',
    updateTime: '2024-03-15 09:00',
    createTime: '2023-05-20',
    studentsCount: 1840,
    tags: ['移动互联网', '小程序'],
    description: '重点介绍移动端支付、社交电商、小程序商城及O2O模式的理论框架与应用实践。',
    ownerId: 'u2',
    ownerName: '李志',
    collaborators: [],
    stats: {
      avgReadRate: '88.1%',
      mediaCount: 112,
      resourceCount: 35,
      questionCount: 200
    }
  },
  {
    id: '7',
    title: '网店经营与管理',
    subtitle: '职业教育规划教材',
    cover: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'core',
    subject: '电子商务',
    academicStage: 'vocational-high',
    version: 'V1.1.0',
    updateTime: '2024-02-10 16:00',
    createTime: '2023-08-01',
    studentsCount: 1560,
    tags: ['网店运营', '客户服务'],
    description: '涵盖网店注册、视觉营销、客服接待、订单处理及售后服务的全流程管理。',
    ownerId: 'u3',
    ownerName: '张帆',
    collaborators: [],
    stats: {
      avgReadRate: '72.5%',
      mediaCount: 64,
      resourceCount: 18,
      questionCount: 110
    }
  },
  {
    id: '8',
    title: '电子商务营销策划',
    subtitle: '品牌出海与内销',
    cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'extension',
    subject: '电子商务',
    academicStage: 'undergraduate',
    version: 'V2.5.0',
    updateTime: '2024-03-20 14:00',
    createTime: '2022-11-20',
    studentsCount: 2800,
    tags: ['营销策略', '品牌建设'],
    description: '深入探讨电商节策划、会员体系设计、社交媒体分销与品牌传播策略。',
    ownerId: 'u1',
    ownerName: '周景瑞',
    collaborators: [],
    stats: {
      avgReadRate: '91.2%',
      mediaCount: 140,
      resourceCount: 30,
      questionCount: 90
    }
  },
  {
    id: '9',
    title: '社交电商营销实战',
    cover: 'https://images.unsplash.com/photo-1557835292-019a7778c4a0?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'extension',
    subject: '电子商务',
    academicStage: 'undergraduate',
    version: 'V1.0.0',
    updateTime: '2024-04-15 10:30',
    createTime: '2024-01-05',
    studentsCount: 1100,
    tags: ['私域流量', '裂变营销'],
    description: '解析基于微信、小红书等社交平台的兴趣电商与信任电商运营逻辑。',
    ownerId: 'u2',
    ownerName: '李志',
    collaborators: [],
    stats: {
      avgReadRate: '66.8%',
      mediaCount: 52,
      resourceCount: 12,
      questionCount: 45
    }
  },
  {
    id: '10',
    title: '网店视觉设计',
    cover: 'https://images.unsplash.com/photo-1541462608141-ad60397d588c?q=80&w=1000&auto=format&fit=crop',
    status: 'published',
    type: 'foundation',
    subject: '电子商务',
    academicStage: 'vocational-mid',
    version: 'V3.0.1',
    updateTime: '2024-03-01 15:20',
    createTime: '2022-09-10',
    studentsCount: 3200,
    tags: ['美工', 'Photoshop', 'UI设计'],
    description: '从色彩搭配到产品精修，手把手教你打造高转化率的电商视觉页面。',
    ownerId: 'u4',
    ownerName: '王教授',
    collaborators: [],
    stats: {
      avgReadRate: '79.9%',
      mediaCount: 320,
      resourceCount: 50,
      questionCount: 80
    }
  },
  {
    id: '3',
    title: '电子商务基础',
    cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop',
    status: 'draft',
    type: 'extension',
    subject: '电子商务',
    academicStage: 'vocational-high',
    version: 'V0.5.0',
    updateTime: '2024-04-22 16:20',
    createTime: '2024-02-10',
    studentsCount: 0,
    tags: ['入门', '基础'],
    description: '电子商务导论性教材，涵盖专业术语、基本架构与未来发展趋势。',
    ownerId: 'u5',
    ownerName: '系统管理员',
    collaborators: [
      { userId: 'u1', userName: '周景瑞', role: 'editor' }
    ],
    progress: 20,
    stats: {
      avgReadRate: '0%',
      mediaCount: 12,
      resourceCount: 5,
      questionCount: 30
    }
  }
];

export const MOCK_CHAPTERS: Chapter[] = [
  {
    id: 'c1',
    textbookId: '1',
    title: '第一章 短视频运营概述',
    no: '1',
    level: 'chapter',
    relatedKnowledgePoints: ['平台分发', '流量池'],
    isVisible: true,
    unlockRule: 'unlimited',
    children: [
      { id: 'c1-1', textbookId: '1', title: '1.1 行业现状与趋势', no: '1.1', level: 'section', relatedKnowledgePoints: ['趋势'], isVisible: true, unlockRule: 'unlimited' },
      { id: 'c1-2', textbookId: '1', title: '1.2 核心运营逻辑', no: '1.2', level: 'section', relatedKnowledgePoints: ['算法'], isVisible: true, unlockRule: 'unlimited' },
    ]
  }
];

export const MOCK_VERSIONS: Version[] = [
  {
    id: 'v2',
    textbookId: '1',
    versionNo: 'V3.2.0',
    notes: '更新了第二章短视频平台最新算法机制',
    author: '李老师',
    date: '2023-10-24',
    time: '14:30',
    isCurrent: true
  },
  {
    id: 'v1',
    textbookId: '1',
    versionNo: 'V3.0.0',
    notes: '年度大版本修订，全面融入直播带货相关内容',
    author: '系统自动',
    date: '2023-09-01',
    time: '09:00',
  }
];

export const MOCK_STUDENTS: StudentStats[] = [
  { id: 's1', name: '王小明', studentId: '202301001', progress: 85, duration: '45.2h', accuracy: '92%', lastActive: '今天 10:23', status: 'excellent' },
  { id: 's2', name: '李雷', studentId: '202301002', progress: 30, duration: '12.5h', accuracy: '45%', lastActive: '3天前', status: 'warning' },
];
