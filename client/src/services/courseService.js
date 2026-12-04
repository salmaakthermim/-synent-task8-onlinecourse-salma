import { api } from './api';

export const courseService = {
  async listCourses(params = {}) {
    const { data } = await api.get('/courses', { params });
    return data;
  },
  async getCategories() {
    const { data } = await api.get('/courses/categories');
    return data;
  },
  async getCourseDetails(id) {
    const { data } = await api.get(`/courses/${id}`);
    return data;
  },
  async createEnrollmentOrder(courseId) {
    const { data } = await api.post(`/enrollments/${courseId}/order`);
    return data;
  },
  async authorizeSandboxPayment(orderId, simulateFailure = false) {
    const { data } = await api.post('/payments/sandbox-authorize', {
      orderId,
      simulateFailure
    });
    return data;
  },
  async verifyPayment(payload) {
    const { data } = await api.post('/payments/verify', payload);
    return data;
  },
  async getMyEnrollments() {
    const { data } = await api.get('/me/enrollments');
    return data;
  },
  async getEnrolledCourseContent(courseId) {
    const { data } = await api.get(`/learn/courses/${courseId}`);
    return data;
  },
  async updateLessonProgress(lessonId, payload) {
    const { data } = await api.patch(`/lessons/${lessonId}/progress`, payload);
    return data;
  }
};
