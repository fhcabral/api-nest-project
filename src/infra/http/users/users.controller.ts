import { Controller, Get, Post, Body, HttpCode } from '@nestjs/common';
import { CreateUserRequestDto } from './dto/create-user.request.dto';
// import { AppService } from './app.service';

@Controller('users')
export class UsersController {
  // constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  
  @Post()
  @HttpCode(201)
  create(@Body() createUserDto: CreateUserRequestDto) {
     return { message: 'User criado (fake)', data: createUserDto };
  }

}
