import React from 'react';
import { useAuth } from './hooks/useAuth';
import { useStream } from './hooks/useStream';
import { useComments } from './hooks/useComments';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Layout/Header';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { StreamViewer } from './components/Stream/StreamViewer';
import { ChatBox } from './components/Chat/ChatBox';
import { NoStreamMessage } from './components/Layout/NoStreamMessage';

function App() {
  const { currentUser, login, logout } = useAuth();
  const { activeStream, startStream, stopStream } = useStream();
  const { comments, addComment, deleteComment, clearComments } = useComments();

  if (!currentUser) {
    return <LoginForm onLogin={login} />;
  }

  const handleStartStream = (title: string, description: string) => {
    startStream(title, description);
    clearComments(); // Clear previous comments when starting new stream
  };

  const handleStopStream = () => {
    stopStream();
    clearComments(); // Clear comments when stopping stream
  };

  const handleAddComment = (message: string) => {
    addComment(currentUser, message);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header currentUser={currentUser} onLogout={logout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentUser.role === 'admin' && (
          <div className="mb-8">
            <AdminDashboard
              activeStream={activeStream}
              onStartStream={handleStartStream}
              onStopStream={handleStopStream}
            />
          </div>
        )}

        {activeStream ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <StreamViewer stream={activeStream} />
            </div>
            <div className="lg:col-span-1">
              <ChatBox
                comments={comments}
                currentUser={currentUser}
                onAddComment={handleAddComment}
                onDeleteComment={deleteComment}
              />
            </div>
          </div>
        ) : (
          <NoStreamMessage />
        )}
      </main>
    </div>
  );
}

export default App;