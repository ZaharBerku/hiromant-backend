import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';
import { IClient } from '../types/clients.types';
import { CreateClientDto } from './create-client.dto';

export class ClientResponseDto extends CreateClientDto implements IClient {
  @ApiProperty({
    example: '1',
    description: "Client's ID",
    type: String,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({
    example: '2023-10-10T10:10:10.000Z',
    description: 'The date and time when the client was created',
    type: String,
    format: 'date-time',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  createdAt: Date;

  @ApiProperty({
    example: '2023-10-10T10:10:10.000Z',
    description: 'The date and time when the client was last updated',
    type: String,
    format: 'date-time',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  updatedAt: Date;
}
