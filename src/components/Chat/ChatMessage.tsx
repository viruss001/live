import React from 'react';
import { Trash2 } from 'lucide-react';
import { Comment } from '../../types';

interface ChatMessageProps {
  comment: Comment;
  canDelete: boolean;
  onDelete: (commentId: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  comment,
  canDelete,
  onDelete
}) => {
  if (comment.isDeleted) {
    return (
      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
        <p className="text-red-400 text-sm italic">Message deleted by moderator</p>
      </div>
    );
  }

  return (
    <div className="group flex items-start gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors">
      <img
        src={comment.avatar}
        alt={comment.username}
        className="w-8 h-8 rounded-full object-cover"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-purple-400 font-semibold text-sm">
            {comment.username}
          </span>
          <span className="text-gray-500 text-xs">
            {comment.timestamp.toLocaleTimeString()}
          </span>
        </div>
        <p className="text-white text-sm break-words">{comment.message}</p>
      </div>
      
      {canDelete && (
        <button
          onClick={() => onDelete(comment.id)}
          className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-300 transition-all"
          title="Delete message"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};