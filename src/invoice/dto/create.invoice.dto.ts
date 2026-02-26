import { IsNotEmpty, IsString } from 'class-validator';

export class CreateInvoiceBodyDTO {
  @IsString()
  @IsNotEmpty()
  merchantId: string;
}
