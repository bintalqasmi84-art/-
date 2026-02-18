
import React from 'react';
import { Teacher } from '../types';

interface ChatListItemProps {
  teacher: Teacher;
}

const ChatListItem: React.FC<ChatListItemProps> = ({ teacher }) => {
  return (
    <div className="flex items-center p-4 bg-white rounded-2xl mb-3 shadow-sm active:bg-gray-50 transition-colors cursor-pointer">
      <img src={teacher.image} alt={teacher.name} className="w-12 h-12 rounded-full object-cover shadow-sm" />
      <div className="mr-3 flex-1 overflow-hidden">
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-bold text-gray-800 text-sm">{teacher.name}</h4>
          <span className="text-[10px] text-gray-400">{teacher.time}</span>
        </div>
        <p className="text-xs text-blue-600 font-medium mb-1">{teacher.subject}</p>
        <p className="text-xs text-gray-500 truncate">{teacher.lastMessage}</p>
      </div>
    </div>
  );
};

export default ChatListItem;
