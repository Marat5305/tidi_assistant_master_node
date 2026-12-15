import { useAuth } from 'react-oidc-context';
import logo from '../../assets/logo.svg';

const AuthPage = () => {
  const auth = useAuth();

  return (
    <div className="flex h-screen items-center justify-center bg-white dark:bg-gray-900">
      <div className="w-full max-w-md p-8 rounded-xl border border-[var(--color-accent)] bg-white dark:bg-gray-900 shadow-sm">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex gap-1 items-end justify-center">
            <img src={logo} alt="Логотип" className="h-8 w-auto" />
            <h2 className="text-2xl font-bold italic tracking-wide text-gradient-logo">тиди</h2>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Добро пожаловать
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Войдите через корпоративную учётную запись
          </p>
        </div>

        {auth.error && (
          <div className="mb-4 text-sm text-red-600 dark:text-red-400">
            Ошибка входа: {auth.error.message}
          </div>
        )}

        <button
          onClick={() => auth.signinRedirect()}
          disabled={auth.isLoading}
          className="w-full py-2 rounded-lg bg-[var(--color-accent)] text-white hover:opacity-90 transition-all font-medium disabled:opacity-50"
        >
          Войти
        </button>
      </div>
    </div>
  );
}

export default AuthPage;