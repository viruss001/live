import { useState, useCallback } from 'react';
import { User } from '../types';

const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'StreamAdmin',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    id: '2',
    username: 'ModeratorMike',
    role: 'moderator',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    id: '3',
    username: 'ViewerSarah',
    role: 'user',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    id: '4',
    username: 'JohnWatcher',
    role: 'user',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  }
];

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((username: string, role: 'admin' | 'user' | 'moderator') => {
    const existingUser = MOCK_USERS.find(u => u.username === username && u.role === role);
    
    if (existingUser) {
      setCurrentUser(existingUser);
      return existingUser;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      role,
      avatar: `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop`
    };

    MOCK_USERS.push(newUser);
    setCurrentUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return {
    currentUser,
    login,
    logout,
    users: MOCK_USERS
  };
};