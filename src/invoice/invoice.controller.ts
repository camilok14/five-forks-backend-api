import {
  Body,
  Controller,
  FileTypeValidator,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateInvoiceBodyDTO } from './dto/create.invoice.dto';

@Controller('invoice')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @Post()
  @UseInterceptors(FileInterceptor('receipt'))
  async createInvoice(
    @UploadedFile(
      new ParseFilePipe({
        validators: [new FileTypeValidator({ fileType: 'image/png' })],
      }),
    )
    receiptFile: Express.Multer.File,
    @Body() body: CreateInvoiceBodyDTO,
  ): Promise<{ id: string }> {
    return this.invoiceService.createInvoice(receiptFile, body.merchantId);
  }
}
