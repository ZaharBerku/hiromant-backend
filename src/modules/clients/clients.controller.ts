import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ClientResponseDto } from './dto/client.dto';

@ApiTags('Clients')
@Controller()
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @ApiOkResponse({
    description: 'The client has been created.',
    type: ClientResponseDto,
  })
  @ApiOperation({ summary: 'Create client' })
  @ApiBody({ type: CreateClientDto })
  @Post('client')
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto);
  }

  @ApiOkResponse({
    description: 'The clients has been found.',
    type: [ClientResponseDto],
  })
  @ApiOperation({ summary: 'Get All clients' })
  @Get('clients')
  findAll() {
    return this.clientsService.findAll();
  }

  @ApiParam({
    name: 'id',
    type: 'string',
    required: true,
    description: "Client's ID",
  })
  @ApiOkResponse({
    description: 'The client has been found.',
    type: ClientResponseDto,
  })
  @ApiOperation({ summary: "Get client by client's ID" })
  @Get('client/:id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @ApiParam({
    name: 'id',
    type: 'string',
    required: true,
    description: "Client's ID",
  })
  @ApiOkResponse({
    description: 'The client has been updated.',
    type: ClientResponseDto,
  })
  @ApiOperation({ summary: "Update client by client's ID" })
  @ApiBody({ type: UpdateClientDto })
  @Patch('client/:id')
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(id, updateClientDto);
  }
}
