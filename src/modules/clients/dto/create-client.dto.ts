import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
  IsUrl,
  IsInt,
  MinDate,
  MaxDate,
  Matches,
} from 'class-validator';
import { HOST_WHITELIST } from 'src/common/constants/hosts';
import { IClient } from '../types/clients.types';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClientDto
  implements Omit<IClient, 'id' | 'createdAt' | 'updatedAt'>
{
  @ApiProperty({
    example: 'Nazar',
    description: "Client's first name",
    type: String,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    example: 'Dubovyk',
    description: "Client's last name",
    type: String,
    required: false,
  })
  @IsString()
  @IsOptional()
  lastName: string;

  @ApiProperty({
    example: '+380XXXXXXXXX',
    description: "Client's phone number in format +380XXXXXXXXX",
    type: String,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+380\d{9}$/, {
    message:
      'Phone number must be a valid Ukrainian number in format +380XXXXXXXXX',
  })
  phoneNumber: string;

  @ApiProperty({
    example: 'https://example.com/photo.jpg',
    description: "URL to client's left hand photo",
    type: String,
    required: false,
  })
  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoLeftHandUrl: string;

  @ApiProperty({
    example: 'https://example.com/photo.jpg',
    description: "URL to client's right hand photo",
    type: String,
    required: false,
  })
  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoRightHandUrl: string;

  @ApiProperty({
    example: '01-01-1990',
    description: "Client's date of birthday",
    type: String,
    required: false,
  })
  @IsDateString()
  @MinDate(new Date('1900-01-01'))
  @MaxDate(new Date())
  @IsOptional()
  dateOfBirthday: string;

  @ApiProperty({
    example: '12345',
    description: "Client's user ID",
    type: String,
    required: true,
  })
  @IsInt()
  @IsNotEmpty()
  userId: number;

  @ApiProperty({
    example: 'nazar123',
    description: "Client's user name",
    type: String,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  userName: string;
}
