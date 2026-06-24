export type UserRole = 'student' | 'teacher' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  createdAt?: number;
  // Additional student fields
  enrollmentDate?: number;
  // Additional teacher fields
  subject?: string;
}
