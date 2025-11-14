import { Class } from '@/types/booking';
import aiProductivityImg from '@/assets/courses/ai-productivity.jpg';
import aiEntrepreneurshipImg from '@/assets/courses/ai-entrepreneurship.jpg';
import chatgptAdvancedImg from '@/assets/courses/chatgpt-advanced.jpg';
import aiImageGenerationImg from '@/assets/courses/ai-image-generation.jpg';
import aiAutomationImg from '@/assets/courses/ai-automation.jpg';
import aiDataAnalysisImg from '@/assets/courses/ai-data-analysis.jpg';
import chatgptLogo from '@/assets/logos/chatgpt-logo.png';
import midjourneyLogo from '@/assets/logos/midjourney-logo.png';
import dalleLogo from '@/assets/logos/dalle-logo.png';
import n8nLogo from '@/assets/logos/n8n-logo.png';

export const mockClasses: Class[] = [
  {
    id: '1',
    title: 'AI 生产力训练营',
    titleEn: 'AI Productivity Bootcamp',
    image: aiProductivityImg,
    description: '学习如何用 AI 工具 10 倍提升工作效率',
    descriptionEn: 'Learn how to 10x your work efficiency with AI tools',
    dateTime: new Date(2025, 10, 20, 14, 0), // Nov 20, 2025, 2:00 PM
    duration: 180,
    mode: 'offline',
    price: 599,
    capacity: 20,
    remainingSlots: 8,
    logos: [chatgptLogo],
    tags: [
      { label: '热门', labelEn: 'Popular', variant: 'destructive' },
      { label: '初级', labelEn: 'Beginner', variant: 'secondary' },
    ],
  },
  {
    id: '2',
    title: 'AI 创业实战班',
    titleEn: 'AI Entrepreneurship Workshop',
    image: aiEntrepreneurshipImg,
    description: '从 0 到 1 打造 AI 驱动的商业模式',
    descriptionEn: 'Build AI-driven business models from scratch',
    dateTime: new Date(2025, 10, 22, 10, 0), // Nov 22, 2025, 10:00 AM
    duration: 240,
    mode: 'online',
    price: 899,
    capacity: 30,
    remainingSlots: 15,
    tags: [
      { label: '进阶', labelEn: 'Advanced', variant: 'default' },
      { label: '实战', labelEn: 'Practical', variant: 'outline' },
    ],
  },
  {
    id: '3',
    title: 'ChatGPT 进阶应用',
    titleEn: 'Advanced ChatGPT Applications',
    image: chatgptAdvancedImg,
    description: '深度挖掘 ChatGPT 的高级使用技巧',
    descriptionEn: 'Deep dive into advanced ChatGPT techniques',
    dateTime: new Date(2025, 10, 25, 19, 0), // Nov 25, 2025, 7:00 PM
    duration: 120,
    mode: 'online',
    price: 399,
    capacity: 50,
    remainingSlots: 32,
    logos: [chatgptLogo],
    tags: [
      { label: '中级', labelEn: 'Intermediate', variant: 'secondary' },
    ],
  },
  {
    id: '4',
    title: 'AI 图像生成大师班',
    titleEn: 'AI Image Generation Masterclass',
    image: aiImageGenerationImg,
    description: '掌握 Midjourney、DALL-E 等 AI 绘画工具',
    descriptionEn: 'Master AI art tools like Midjourney and DALL-E',
    dateTime: new Date(2025, 10, 27, 14, 30), // Nov 27, 2025, 2:30 PM
    duration: 150,
    mode: 'offline',
    price: 699,
    capacity: 15,
    remainingSlots: 3,
    logos: [midjourneyLogo, dalleLogo],
    tags: [
      { label: '即将满额', labelEn: 'Almost Full', variant: 'destructive' },
      { label: '创意设计', labelEn: 'Creative', variant: 'outline' },
    ],
  },
  {
    id: '5',
    title: 'AI 自动化工作流 (N8N)',
    titleEn: 'AI Automation Workflows (N8N)',
    image: aiAutomationImg,
    description: '使用 N8N 和 AI 自动化你的日常工作任务',
    descriptionEn: 'Automate your daily tasks with N8N and AI',
    dateTime: new Date(2025, 10, 29, 15, 0), // Nov 29, 2025, 3:00 PM
    duration: 180,
    mode: 'online',
    price: 549,
    capacity: 40,
    remainingSlots: 28,
    logos: [n8nLogo],
    tags: [
      { label: '新课程', labelEn: 'New', variant: 'destructive' },
      { label: '中级', labelEn: 'Intermediate', variant: 'secondary' },
    ],
  },
  {
    id: '6',
    title: 'AI 数据分析实战',
    titleEn: 'AI Data Analysis Workshop',
    image: aiDataAnalysisImg,
    description: '利用 AI 进行高效数据分析和决策',
    descriptionEn: 'Efficient data analysis and decision-making with AI',
    dateTime: new Date(2025, 11, 1, 10, 0), // Dec 1, 2025, 10:00 AM
    duration: 210,
    mode: 'offline',
    price: 799,
    capacity: 18,
    remainingSlots: 12,
    tags: [
      { label: '进阶', labelEn: 'Advanced', variant: 'default' },
      { label: '实战', labelEn: 'Practical', variant: 'outline' },
    ],
  },
];

// Mock bookings data for admin panel
export const mockBookings = [
  {
    id: 'b1',
    name: '张三',
    email: 'zhang@example.com',
    phone: '+60123456789',
    classId: '1',
    className: 'AI 生产力训练营',
    classDateTime: new Date(2025, 10, 20, 14, 0),
    paymentStatus: 'paid' as const,
    notes: '希望能多讲些实际案例',
    createdAt: new Date(2025, 10, 15, 10, 30),
  },
  {
    id: 'b2',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+60198765432',
    classId: '2',
    className: 'AI 创业实战班',
    classDateTime: new Date(2025, 10, 22, 10, 0),
    paymentStatus: 'pending' as const,
    createdAt: new Date(2025, 10, 16, 14, 20),
  },
  {
    id: 'b3',
    name: '李四',
    email: 'li@example.com',
    phone: '+60123456780',
    classId: '3',
    className: 'ChatGPT 进阶应用',
    classDateTime: new Date(2025, 10, 25, 19, 0),
    paymentStatus: 'paid' as const,
    notes: '',
    createdAt: new Date(2025, 10, 18, 9, 15),
  },
];
