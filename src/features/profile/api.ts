import axiosClient from '@/api/axiosClient';

import type { Profile } from './types';

export async function getProfile() {
  return axiosClient.get<Profile>('/auth/me');
}
