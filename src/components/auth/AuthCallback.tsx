import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';

const AuthCallback = () => {
  const auth = useAuth();

  useEffect(() => {
    console.log('callback state', {
      isLoading: auth.isLoading,
      isAuthenticated: auth.isAuthenticated,
      error: auth.error,
    });

    if (auth.isAuthenticated) {
      window.location.replace('/');
    }
  }, [auth.isAuthenticated]);

  if (auth.error) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-red-600 dark:text-red-400">
          Ошибка входа: {auth.error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-900">
      <div className="text-gray-500 dark:text-gray-400">Вход…</div>
    </div>
  );
}

export default AuthCallback;