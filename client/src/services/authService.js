import { api } from './api';

export const authService = {
  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },
  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },
  async firebaseLogin(idToken) {
    const { data } = await api.post('/auth/firebase', { idToken });
    return data;
  },
  async verifyEmail(token) {
    const { data } = await api.post('/auth/verify-email', { token });
    return data;
  },
  async resendVerification() {
    const { data } = await api.post('/auth/resend-verification');
    return data;
  },
  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },
  async resetPassword(payload) {
    const { data } = await api.post('/auth/reset-password', payload);
    return data;
  },
  async getMe() {
    const { data } = await api.get('/auth/me');
    return data;
  },
  async updateProfile(payload) {
    const { data } = await api.patch('/auth/profile', payload);
    return data;
  },
  async changePassword(payload) {
    const { data } = await api.patch('/auth/change-password', payload);
    return data;
  }
};
