import { Module } from '@nestjs/common';
import { UsersModule } from './infra/http/users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
