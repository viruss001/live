import { useState, useCallback } from 'react';
import { Comment, User } from '../types';

export const useComments = () => {
  const [comments, setComments] = useState<Comment[]>([]);

  const addComment = useCallback((user: User, message: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      message,
      timestamp: new Date(),
      isDeleted: false
    };

    setComments(prev => [...prev, newComment]);
  }, []);

  const deleteComment = useCallback((commentId: string) => {
    setComments(prev => 
      prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, isDeleted: true }
          : comment
      )
    );
  }, []);

  const clearComments = useCallback(() => {
    setComments([]);
  }, []);

  return {
    comments,
    addComment,
    deleteComment,
    clearComments
  };
};