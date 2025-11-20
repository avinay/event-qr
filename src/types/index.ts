export interface Contact {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  linkedin?: string;
  timestamp: number; // When the contact was added
}

export type UserProfile = Omit<Contact, 'id' | 'timestamp'>;

