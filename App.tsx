
import React, { useState, useEffect } from 'react';
import { 
  Home as HomeIcon, 
  Users, 
  CheckSquare, 
  Trophy, 
  User, 
  Search, 
  Bell, 
  Plus,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { TabType } from './types';
import { STRATEGIES, MOCK_TEACHERS, MOCK_FEATURED_POSTS } from './constants';
import StrategyIcon from './components/StrategyIcon';
import PostCard from './components/PostCard';
import ChatListItem from './components/ChatListItem';
import NewPostModal from './components/NewPostModal';
import { getStudyAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.HOME);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiAdvice, setAiAdvice] = useState<string>('جارٍ تحميل نصيحة اليوم...');

  useEffect(() => {
    const fetchAdvice = async () => {
      const advice = await getStudyAdvice('تنظيم الوقت الدراسي');
      setAiAdvice(advice);
    };
    fetchAdvice();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case TabType.HOME:
        return (
          <div className="flex flex-col space-y-6 pb-24 px-4 pt-4">
            {/* Header / Search */}
            <div className="flex items-center space-x-3 space-x-reverse mb-2">
               <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="ابحث عن معلم أو مادة..." 
                    className="w-full bg-white border-none rounded-2xl py-3 pr-10 pl-4 text-sm shadow-sm focus:ring-2 focus:ring-blue-300"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
               </div>
               <button className="bg-white p-3 rounded-2xl shadow-sm relative">
                  <Bell className="w-5 h-5 text-gray-600" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
            </div>

            {/* AI Banner */}
            <div className="bg-gradient-to-l from-blue-600 to-indigo-700 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 space-x-reverse mb-2">
                    <Sparkles className="w-4 h-4 text-blue-200" />
                    <span className="text-xs font-bold text-blue-100 opacity-80 uppercase tracking-wider">نصيحة اليوم الذكية</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed italic">"{aiAdvice}"</p>
                </div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl"></div>
            </div>

            {/* Strategies Grid */}
            <section>
              <h2 className="text-lg font-bold text-gray-800 mb-4 px-1">استراتيجيات حديثة</h2>
              <div className="flex overflow-x-auto space-x-6 space-x-reverse pb-2 no-scrollbar">
                {STRATEGIES.map((strategy) => (
                  <StrategyIcon 
                    key={strategy.id} 
                    name={strategy.name} 
                    icon={strategy.icon} 
                    color={strategy.color}
                    onClick={() => console.log('Strategy clicked:', strategy.id)}
                  />
                ))}
              </div>
            </section>

            {/* Featured Posts (Horizontal) */}
            <section>
              <div className="flex justify-between items-center mb-4 px-1">
                <h2 className="text-lg font-bold text-gray-800">المشاركات المتميزة</h2>
                <button 
                  onClick={() => setActiveTab(TabType.FEATURED)}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  عرض الكل
                </button>
              </div>
              <div className="flex overflow-x-auto space-x-4 space-x-reverse pb-4 no-scrollbar">
                {MOCK_FEATURED_POSTS.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>

            {/* Recent Conversations */}
            <section>
              <h2 className="text-lg font-bold text-gray-800 mb-4 px-1">محادثات حديثة</h2>
              <div className="flex flex-col">
                {MOCK_TEACHERS.map(teacher => (
                  <ChatListItem key={teacher.id} teacher={teacher} />
                ))}
              </div>
            </section>
          </div>
        );
      
      case TabType.TEACHERS:
        return (
          <div className="p-4 flex flex-col space-y-4 pb-24">
            <h1 className="text-2xl font-bold mb-4">قائمة المعلمين</h1>
            {MOCK_TEACHERS.map(teacher => (
              <div key={teacher.id} className="bg-white p-4 rounded-3xl flex items-center shadow-sm">
                <img src={teacher.image} className="w-16 h-16 rounded-2xl object-cover" alt="" />
                <div className="mr-4 flex-1">
                   <h3 className="font-bold text-lg">{teacher.name}</h3>
                   <p className="text-blue-600 text-sm">{teacher.subject}</p>
                   <div className="flex items-center mt-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(teacher.rating) ? 'fill-current' : 'text-gray-300'}>★</span>
                        ))}
                      </div>
                      <span className="text-xs text-gray-400 mr-2">{teacher.rating}</span>
                   </div>
                </div>
                <button className="bg-blue-50 p-3 rounded-full text-blue-600">
                  <MessageSquare className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        );

      case TabType.TASKS:
        return (
          <div className="p-4 space-y-6 pb-24">
             <h1 className="text-2xl font-bold">المهام الدراسية</h1>
             <div className="space-y-4">
                {[
                  { title: 'حل تمارين التفاضل', subject: 'الرياضيات', due: 'غداً', status: 'pending' },
                  { title: 'كتابة مقال عن البيئة', subject: 'اللغة العربية', due: 'بعد غد', status: 'pending' },
                  { title: 'رسم دورة حياة الضفدع', subject: 'العلوم', due: 'منتهية', status: 'completed' }
                ].map((task, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl flex items-center justify-between border-r-4 border-blue-500 shadow-sm">
                    <div>
                      <h3 className="font-bold">{task.title}</h3>
                      <p className="text-xs text-gray-500">{task.subject} • الموعد: {task.due}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-gray-200'}`}>
                      {task.status === 'completed' && <CheckSquare className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );

      case TabType.FEATURED:
        return (
          <div className="p-4 pb-24">
             <h1 className="text-2xl font-bold mb-6">لوحة الشرف والمشاركات</h1>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...MOCK_FEATURED_POSTS, ...MOCK_FEATURED_POSTS].map((post, idx) => (
                  <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm">
                     <img src={post.image} className="w-full h-48 object-cover" alt="" />
                     <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                           <h3 className="font-bold">{post.title}</h3>
                           <div className="bg-yellow-50 text-yellow-600 px-2 py-1 rounded-lg text-xs font-bold">
                             {post.teacherRating} ★
                           </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{post.description}</p>
                        <div className="flex items-center border-t pt-3">
                           <div className="w-8 h-8 bg-blue-100 rounded-full mr-2"></div>
                           <span className="text-sm font-medium mr-2">{post.studentName}</span>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        );

      case TabType.PROFILE:
        return (
          <div className="p-4 flex flex-col items-center pb-24">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
                 <img src="https://picsum.photos/seed/user/200/200" alt="Profile" />
              </div>
              <button className="absolute bottom-0 left-0 bg-blue-600 text-white p-2 rounded-full shadow-lg">
                <User className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">عبدالله محمد</h2>
            <p className="text-gray-500 mb-8">الصف الثاني الثانوي - علمي</p>
            
            <div className="grid grid-cols-3 gap-4 w-full mb-8">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-xl font-bold text-blue-600">١٢</span>
                <span className="text-[10px] text-gray-400">مشاركة</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-xl font-bold text-green-600">٨</span>
                <span className="text-[10px] text-gray-400">مهام مكتملة</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-xl font-bold text-yellow-600">٤٥٠</span>
                <span className="text-[10px] text-gray-400">نقاط تميز</span>
              </div>
            </div>

            <div className="w-full space-y-3">
              <button className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
                <span className="font-medium">إعدادات الحساب</span>
                <span className="text-gray-400">←</span>
              </button>
              <button className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
                <span className="font-medium">الإشعارات</span>
                <span className="text-gray-400">←</span>
              </button>
              <button className="w-full bg-red-50 p-4 rounded-2xl flex items-center justify-between text-red-600">
                <span className="font-bold">تسجيل الخروج</span>
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col relative overflow-hidden shadow-2xl">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {renderContent()}
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 left-6 z-40 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center active:scale-90 transition-transform"
      >
        <Plus className="w-8 h-8" />
      </button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-lg border-t border-gray-100 flex justify-around items-center py-4 px-2 z-50">
        <NavButton 
          active={activeTab === TabType.HOME} 
          icon={<HomeIcon className="w-6 h-6" />} 
          label="الرئيسية" 
          onClick={() => setActiveTab(TabType.HOME)} 
        />
        <NavButton 
          active={activeTab === TabType.TEACHERS} 
          icon={<Users className="w-6 h-6" />} 
          label="المعلمون" 
          onClick={() => setActiveTab(TabType.TEACHERS)} 
        />
        <NavButton 
          active={activeTab === TabType.TASKS} 
          icon={<CheckSquare className="w-6 h-6" />} 
          label="المهام" 
          onClick={() => setActiveTab(TabType.TASKS)} 
        />
        <NavButton 
          active={activeTab === TabType.FEATURED} 
          icon={<Trophy className="w-6 h-6" />} 
          label="المتميزون" 
          onClick={() => setActiveTab(TabType.FEATURED)} 
        />
        <NavButton 
          active={activeTab === TabType.PROFILE} 
          icon={<User className="w-6 h-6" />} 
          label="ملفي" 
          onClick={() => setActiveTab(TabType.PROFILE)} 
        />
      </nav>

      {/* Modals */}
      <NewPostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-1 transition-all ${active ? 'text-blue-600' : 'text-gray-400'}`}
  >
    <div className={`p-1 rounded-xl transition-all ${active ? 'bg-blue-50 scale-110' : ''}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-bold ${active ? 'opacity-100' : 'opacity-70'}`}>{label}</span>
  </button>
);

export default App;
