// src/App.tsx
import { useAuth } from 'react-oidc-context';
// import { AuthPage } from './components/auth/AuthPage';
import AuthPage from './components/auth/AuthPage';
// import { AuthSync } from './components/auth/AuthSync';
import AuthSync from './components/auth/AuthSync';
import { ThreadSidebar } from './components/chat/ThreadSidebar';
import { ChatContainer } from './components/chat/ChatContainer';
import { AgentSidebar } from './components/chat/AgentSidebar';

function App() {
  const auth = useAuth();

  if (auth.isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-gray-500 dark:text-gray-400">Загрузка…</div>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <>
      <AuthSync />
      <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-900">
        <ThreadSidebar />
        <ChatContainer />
        <AgentSidebar />
      </div>
    </>
  );
}

export default App;