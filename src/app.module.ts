import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InvoiceModule } from './invoice/invoice.module';
import { FirebaseModule } from './firebase/firebase.module';

@Module({
  imports: [FirebaseModule.forRoot(), InvoiceModule, FirebaseModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
