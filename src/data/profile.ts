export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  avatar?: string;
  joinedAt: string;
}

export const initialProfile: UserProfile = {
  id: 'user-001',
  firstName: 'Hieu',
  lastName: 'Do Trung',
  displayName: 'Do Trung Hieu',
  email: 'hieudotrung@example.com',
  joinedAt: '2026-01-15',
};
