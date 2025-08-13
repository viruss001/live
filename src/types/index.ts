export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user' | 'moderator';
  avatar: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: Date;
  isDeleted?: boolean;
}

export interface Stream {
  id: string;
  title: string;
  description: string;
  isLive: boolean;
  viewerCount: number;
  startTime?: Date;
  thumbnail: string;
}

export interface AppState {
  currentUser: User | null;
  activeStream: Stream | null;
  comments: Comment[];
  users: User[];
}