import { BadRequestException, Injectable } from '@nestjs/common';
import { FieldValue, Firestore } from 'firebase-admin/firestore';
import { InjectFirebaseFirestore } from 'src/firebase/inject.firebase.decorator';

@Injectable()
export class InvoiceService {
  constructor(
    @InjectFirebaseFirestore() private readonly firestore: Firestore,
  ) {}

  async createInvoice(
    merchantId: string,
    amount: number,
    subject: string,
  ): Promise<{ id: string }> {
    const merchantsCollection = this.firestore.collection('merchants');
    const snap = await merchantsCollection.doc(merchantId).get();
    if (!snap.exists) {
      throw new BadRequestException(
        `There is no merchant with id ${merchantId}`,
      );
    }
    const merchant = snap.data() as { name: string };

    const invoicesCollection = this.firestore.collection('invoices');
    const result = await invoicesCollection.add({
      amount: amount,
      currency: 'CLP',
      merchantId: merchantId,
      merchantName: merchant.name,
      subject: subject,
      updatedAt: FieldValue.serverTimestamp(),
      // userId is pending when user pays
    });
    return { id: result.id };
  }
}
