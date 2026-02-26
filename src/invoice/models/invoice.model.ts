import { Receipt } from './receipt.model';

export interface Invoice extends Receipt {
  currency: string;
  merchantId: string;
  merchantName: string;
  userId?: string;
}
