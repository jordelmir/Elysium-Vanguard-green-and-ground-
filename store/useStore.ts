import { create } from 'zustand';
import { User, AuthState } from '../types';

interface GlobalState extends AuthState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<GlobalState>((set) => ({
  user: JSON.parse(localStorage.getItem('vp_user') || 'null'),
  token: localStorage.getItem('vp_token'),
  sidebarOpen: true,

  login: (user: User, token: string) => {
    localStorage.setItem('vp_user', JSON.stringify(user));
    localStorage.setItem('vp_token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('vp_user');
    localStorage.removeItem('vp_token');
    set({ user: null, token: null });
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));