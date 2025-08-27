import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Controller()
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post('client')
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto);
  }

  @Get('clients')
  findAll() {
    return this.clientsService.findAll();
  }

  @Get('client/:id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @Patch('client/:id')
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(id, updateClientDto);
  }
}
