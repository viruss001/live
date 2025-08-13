import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import { Comment, User } from '../../types';
import { ChatMessage } from './ChatMessage';

interface ChatBoxProps {
  comments: Comment[];
  currentUser: User;
  onAddComment: (message: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  comments,
  currentUser,
  onAddComment,
  onDeleteComment
}) => {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const canDeleteComments = currentUser.role === 'moderator' || currentUser.role === 'admin';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [comments]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onAddComment(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 flex flex-col h-[600px]">
      {/* Header */}
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-white font-semibold">Live Chat</h3>
          <span className="text-gray-400 text-sm">({comments.length})</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {comments.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No messages yet</p>
              <p className="text-sm">Be the first to comment!</p>
            </div>
          </div>
        ) : (
          comments.map((comment) => (
            <ChatMessage
              key={comment.id}
              comment={comment}
              canDelete={canDeleteComments}
              onDelete={onDeleteComment}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-white/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            maxLength={200}
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-400">
            Chatting as {currentUser.username}
          </span>
          <span className="text-xs text-gray-400">
            {message.length}/200
          </span>
        </div>
      </form>
    </div>
  );
};