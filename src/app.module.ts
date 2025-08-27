import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ClientsModule } from './modules/clients/clients.module';

@Module({
  imports: [ClientsModule],
  controllers: [AppController],
})
export class AppModule {}
