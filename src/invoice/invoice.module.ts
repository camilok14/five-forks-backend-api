import { Module } from '@nestjs/common';
import { InvoiceController } from './invoice.controller';
import { InvoiceService } from './invoice.service';
import Anthropic from '@anthropic-ai/sdk';

@Module({
  controllers: [InvoiceController],
  providers: [
    InvoiceService,
    {
      provide: 'ANTHROPIC_CLIENT',
      useFactory: () =>
        new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }),
    },
  ],
})
export class InvoiceModule {}
