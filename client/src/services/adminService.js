import { api } from './api';

export const adminService = {
  async getStats() {
    const { data } = await api.get('/admin/stats');
    return data;
  },
  async listCourses() {
    const { data } = await api.get('/admin/courses');
    return data;
  },
  async createCourse(payload) {
    const { data } = await api.post('/admin/courses', payload);
    return data;
  },
  async updateCourse(id, payload) {
    const { data } = await api.patch(`/admin/courses/${id}`, payload);
    return data;
  },
  async deleteCourse(id) {
    const { data } = await api.delete(`/admin/courses/${id}`);
    return data;
  },
  async getCourseCurriculum(courseId) {
    const { data } = await api.get(`/admin/courses/${courseId}/curriculum`);
    return data;
  },
  async createModule(courseId, payload) {
    const { data } = await api.post(`/admin/courses/${courseId}/modules`, payload);
    return data;
  },
  async updateModule(moduleId, payload) {
    const { data } = await api.patch(`/admin/modules/${moduleId}`, payload);
    return data;
  },
  async deleteModule(moduleId) {
    const { data } = await api.delete(`/admin/modules/${moduleId}`);
    return data;
  },
  async createLesson(moduleId, payload) {
    const { data } = await api.post(`/admin/modules/${moduleId}/lessons`, payload);
    return data;
  },
  async updateLesson(lessonId, payload) {
    const { data } = await api.patch(`/admin/lessons/${lessonId}`, payload);
    return data;
  },
  async deleteLesson(lessonId) {
    const { data } = await api.delete(`/admin/lessons/${lessonId}`);
    return data;
  },
  async listUsers(params = {}) {
    const { data } = await api.get('/admin/users', { params });
    return data;
  },
  async updateUserRole(userId, role) {
    const { data } = await api.patch(`/admin/users/${userId}/role`, { role });
    return data;
  },
  async listEnrollments() {
    const { data } = await api.get('/admin/enrollments');
    return data;
  }
};
