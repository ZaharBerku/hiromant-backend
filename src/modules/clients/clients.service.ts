import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientEntity } from './entities/client.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(ClientEntity)
    private readonly clients: Repository<ClientEntity>,
  ) {}

  async create(createClientDto: CreateClientDto): Promise<ClientEntity> {
    const newClient = this.clients.create(createClientDto);
    return await this.clients.save(newClient);
  }

  async findAll(): Promise<ClientEntity[]> {
    return await this.clients.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<ClientEntity> {
    const client = await this.clients.findOne({ where: { id } });
    if (!client) {
      throw new Error(`Client with id ${id} not found`);
    }

    return client;
  }

  async update(
    id: string,
    updateClientDto: UpdateClientDto,
  ): Promise<ClientEntity> {
    const client = await this.findOne(id);
    Object.assign(client, updateClientDto);

    return await this.clients.save(client);
  }
}
