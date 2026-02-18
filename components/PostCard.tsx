
import React from 'react';
import { Star } from 'lucide-react';
import { FeaturedPost } from '../types';

interface PostCardProps {
  post: FeaturedPost;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="min-w-[280px] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      <img src={post.image} alt={post.title} className="h-40 w-full object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-sm line-clamp-1">{post.title}</h3>
          <div className="flex items-center text-yellow-500">
             <Star className="w-3 h-3 fill-current" />
             <span className="text-xs font-bold mr-1">{post.teacherRating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{post.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
              {post.studentName.charAt(0)}
            </div>
            <span className="text-xs font-medium text-gray-700">{post.studentName}</span>
          </div>
          <span className="text-[10px] text-gray-400">{post.date}</span>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
