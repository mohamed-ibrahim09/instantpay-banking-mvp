import type { Notification } from '../types';
import { mockNotifications } from './mock-data';

export const notificationService = {
  async getNotifications(): Promise<Notification[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockNotifications;
  },

  async markAsRead(id: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    // In production, this would update the notification in the database
  },

  async markAllAsRead(): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    // In production, this would update all notifications in the database
  },

  async deleteNotification(id: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    // In production, this would delete the notification from the database
  },
};
