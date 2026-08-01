import { useCallback, useState } from 'react';

import { useAuthStore } from '@/app/store/authStore';

import { register as registerRequest } from '../api';
import type { RegisterData } from '../types';

export function useRegister() {
  const loginSession = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = useCallback(
    async (data: RegisterData) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await registerRequest(data);
        loginSession(response.user, response.token, response.refreshToken ?? null);
        return response;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to create account right now.';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [loginSession]
  );

  return { register, isLoading, error, setError };
}
