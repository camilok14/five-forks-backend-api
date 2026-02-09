import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateInvoiceBodyDTO {
  @IsString()
  @IsNotEmpty()
  merchantId: string;

  @IsInt()
  @Min(5000)
  amount: number;

  @IsString()
  @IsNotEmpty()
  subject: string;
}
