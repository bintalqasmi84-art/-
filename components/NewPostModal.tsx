
import React, { useState } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';
import { generateProjectIdea } from '../services/geminiService';

interface NewPostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewPostModal: React.FC<NewPostModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  if (!isOpen) return null;

  const handleAISuggest = async () => {
    setLoadingAI(true);
    const idea = await generateProjectIdea('العلوم أو الفنون');
    setTitle(idea.title);
    setDesc(idea.description);
    setLoadingAI(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-full duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">إضافة مشاركة جديدة</h2>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 bg-gray-50">
            <Upload className="w-10 h-10 mb-2" />
            <span className="text-sm">اضغط لرفع ملف أو صورة المشاركة</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">عنوان المشاركة</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-100 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-400" 
              placeholder="مثلاً: مشروعي للذكاء الاصطناعي"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">وصف موجز</label>
            <textarea 
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-gray-100 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-400 h-24" 
              placeholder="تحدث قليلاً عن إبداعك..."
            />
          </div>

          <button 
            onClick={handleAISuggest}
            disabled={loadingAI}
            className="w-full flex items-center justify-center space-x-2 space-x-reverse bg-gradient-to-r from-purple-500 to-blue-500 text-white p-3 rounded-xl font-bold text-sm shadow-md active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loadingAI ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Sparkles className="w-4 h-4" />}
            <span>اقترح فكرة مشروع بذكاء Gemini</span>
          </button>

          <button className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-base shadow-lg active:scale-[0.98] transition-all">
            نشر المشاركة
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewPostModal;
