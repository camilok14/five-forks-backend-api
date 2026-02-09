import { Body, Controller, Post } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { CreateInvoiceBodyDTO } from './dto/create.invoice.dto';

@Controller('invoice')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @Post()
  async createInvoice(
    @Body() body: CreateInvoiceBodyDTO,
  ): Promise<{ id: string }> {
    return await this.invoiceService.createInvoice(
      body.merchantId,
      body.amount,
      body.subject,
    );
  }
}
