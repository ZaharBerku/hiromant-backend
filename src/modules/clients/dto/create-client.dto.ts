import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
  IsUrl,
  IsInt,
} from 'class-validator';
import { HOST_WHITELIST } from 'src/common/constants/hosts';
import { IClient } from '../types/clients.types';

export class CreateClientDto
  implements Omit<IClient, 'id' | 'createdAt' | 'updatedAt'>
{
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsOptional()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoLeftHand: string;

  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoRightHand: string;

  @IsDateString()
  dateOfBirthday: string;

  @IsInt()
  @IsNotEmpty()
  userId: number;

  @IsInt()
  @IsNotEmpty()
  userName: string;
}
