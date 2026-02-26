import { Timestamp } from 'firebase-admin/firestore';

export interface Merchant {
  id: string;
  active: boolean;
  cashbackPercentage: number;
  createdAt: Timestamp;
  name: string;
}
