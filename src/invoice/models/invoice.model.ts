export interface Invoice {
  amount: number;
  currency: string;
  merchantId: string;
  merchantName: string;
  subject: string;
  userId?: string;
}
