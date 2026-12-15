import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';
import { useUserStore } from '../../store/userStore';

const AuthSync = () => {
  const auth = useAuth();
  const updateUser = useUserStore((s) => s.updateUser);
  const resetUser = useUserStore((s) => s.resetUser);

  // 1. Профиль → userStore
  useEffect(() => {
    if (auth.isAuthenticated && auth.user?.profile) {
      const p = auth.user.profile;
      updateUser({
        name: p.name ?? p.preferred_username ?? p.email ?? 'Пользователь',
        email: p.email ?? '',
        department: (p as any).department ?? '',
      });
    } else if (!auth.isLoading && !auth.isAuthenticated) {
      resetUser();
    }
  }, [auth.isAuthenticated, auth.user, auth.isLoading, updateUser, resetUser]);

  // 2. Токен → localStorage.auth_token (чтобы apiClient его видел)
  useEffect(() => {
    if (auth.user?.access_token) {
      localStorage.setItem('auth_token', auth.user.access_token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }, [auth.user?.access_token]);

  // 3. Подписка на обновление токена (automaticSilentRenew)
  useEffect(() => {
    const subLoaded = auth.events.addUserLoaded((u) => {
      localStorage.setItem('auth_token', u.access_token);
    });
    const subUnloaded = auth.events.addUserUnloaded(() => {
      localStorage.removeItem('auth_token');
    });
    return () => {
      subLoaded();
      subUnloaded();
    };
  }, [auth.events]);

  return null;
}

export default AuthSync;