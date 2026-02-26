import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DocumentReference, Firestore } from 'firebase-admin/firestore';
import { Storage } from 'firebase-admin/storage';
import {
  InjectFirebaseFirestore,
  InjectFirebaseStorage,
} from 'src/firebase/inject.firebase.decorator';
import Anthropic from '@anthropic-ai/sdk';
import { Merchant } from './models/merchant.model';
import { Invoice } from './models/invoice.model';
import { Receipt, ReceiptJSONSchema } from './models/receipt.model';

@Injectable()
export class InvoiceService {
  constructor(
    @InjectFirebaseFirestore() private readonly firestore: Firestore,
    @InjectFirebaseStorage() private readonly storage: Storage,
    @Inject('ANTHROPIC_CLIENT') private readonly anthropic: Anthropic,
  ) {}

  private async setInvoice(
    ref: DocumentReference,
    merchant: Merchant,
    receiptFile: Express.Multer.File,
  ): Promise<void> {
    const [response] = await Promise.all([
      this.anthropic.messages.create({
        model: 'claude-haiku-4-5',
        max_tokens: 8192,
        system:
          'You are a receipt parser. Extract structured data from receipt images and return only valid JSON with no markdown.',
        tools: [
          {
            name: 'extract_receipt',
            description: 'Extract structured data from a receipt image',
            input_schema: ReceiptJSONSchema,
          },
        ],
        tool_choice: { type: 'tool', name: 'extract_receipt' },
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type:
                    receiptFile.mimetype as Anthropic.Base64ImageSource['media_type'],
                  data: receiptFile.buffer.toString('base64'),
                },
              },
              {
                type: 'text',
                text: 'Extract all receipt data into a JSON object. Return only raw JSON, no markdown.',
              },
            ],
          },
        ],
      }),
      this.storage
        .bucket()
        .file(`${ref.id}/${receiptFile.filename ?? receiptFile.originalname}`)
        .save(receiptFile.buffer, {
          resumable: false,
          contentType: receiptFile.mimetype,
        }),
    ]);
    const toolUse = response.content.find((x) => x.type === 'tool_use');
    await ref.set({
      merchantId: merchant.id,
      merchantName: merchant.name,
      currency: 'CLP',
      ...(toolUse?.input as Receipt),
    } as Invoice);
  }

  async createInvoice(
    receiptFile: Express.Multer.File,
    merchantId: string,
  ): Promise<{ id: string }> {
    const merchantSnap = await this.firestore
      .collection('merchants')
      .doc(merchantId)
      .get();
    if (!merchantSnap.exists) {
      throw new BadRequestException(
        `There is no merchant with id ${merchantId}`,
      );
    }
    const invoiceRef = this.firestore.collection('invoices').doc();
    void this.setInvoice(
      invoiceRef,
      { id: merchantId, ...merchantSnap.data() } as Merchant,
      receiptFile,
    );
    return { id: invoiceRef.id };
  }
}
