import { NestFactory } from '@nestjs/core';
import { Module, Controller, Get, Post, Body } from '@nestjs/common';

type Ticket = { id: number; title: string };

@Controller('tickets')
class TicketController {
  private tickets: Ticket[] = [];

  @Get()
  list() { return this.tickets; }

  @Post()
  create(@Body() body: { title?: string }) {
    if (!body?.title) return { message: 'title is required' };
    const ticket = { id: this.tickets.length + 1, title: body.title };
    this.tickets.push(ticket);
    return ticket;
  }
}

@Module({ controllers: [TicketController] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3101);
  console.log('NestJS API: http://localhost:3101/tickets');
}
bootstrap();
