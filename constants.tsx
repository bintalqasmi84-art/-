
import React from 'react';
import { Users, Lightbulb, Briefcase, Monitor, PuzzlePiece } from 'lucide-react';

export const STRATEGIES = [
  { 
    id: 'cooperative', 
    name: 'التعلم التعاوني', 
    icon: <Users className="w-6 h-6 text-blue-600" />,
    color: 'bg-blue-100'
  },
  { 
    id: 'critical', 
    name: 'التفكير الناقد', 
    icon: <Lightbulb className="w-6 h-6 text-yellow-600" />,
    color: 'bg-yellow-100'
  },
  { 
    id: 'projects', 
    name: 'التعلم بالمشاريع', 
    icon: <Briefcase className="w-6 h-6 text-emerald-600" />,
    color: 'bg-emerald-100'
  },
  { 
    id: 'blended', 
    name: 'التعلم المدمج', 
    icon: <Monitor className="w-6 h-6 text-purple-600" />,
    color: 'bg-purple-100'
  },
  { 
    id: 'gamification', 
    name: 'الألعاب التعليمية', 
    icon: <div className="text-pink-600 font-bold">🎮</div>,
    color: 'bg-pink-100'
  }
];

export const MOCK_TEACHERS = [
  { id: '1', name: 'أ. أحمد علي', subject: 'الرياضيات', image: 'https://picsum.photos/seed/t1/200/200', lastMessage: 'لا تنسوا حل الواجب المنزلي صفحة ٤٥', time: '١٠:٣٠ ص', rating: 4.8 },
  { id: '2', name: 'أ. سارة خالد', subject: 'العلوم', image: 'https://picsum.photos/seed/t2/200/200', lastMessage: 'المختبر جاهز للتجربة غداً', time: '٠٩:١٥ ص', rating: 4.9 },
  { id: '3', name: 'أ. محمد حسن', subject: 'اللغة العربية', image: 'https://picsum.photos/seed/t3/200/200', lastMessage: 'تم رفع ملخص درس النحو', time: 'أمس', rating: 4.7 },
];

export const MOCK_FEATURED_POSTS = [
  { id: '1', studentName: 'يوسف العتيبي', title: 'نموذج للمجموعة الشمسية', description: 'مشروع متميز لتمثيل الكواكب والمدارات بدقة عالية باستخدام مواد معادة التدوير.', image: 'https://picsum.photos/seed/p1/400/300', teacherRating: 5, date: '٢٠٢٤/٠٥/١٠' },
  { id: '2', studentName: 'ليان القحطاني', title: 'قصيدة في حب الوطن', description: 'إلقاء شعري رائع يعبر عن مهارات لغوية متقدمة وعاطفة وطنية صادقة.', image: 'https://picsum.photos/seed/p2/400/300', teacherRating: 5, date: '٢٠٢٤/٠٥/٠٨' },
];
