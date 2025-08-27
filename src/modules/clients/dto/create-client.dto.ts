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
  @Matches(/^\+380\d{9}$/, {
    message:
      'Phone number must be a valid Ukrainian number in format +380XXXXXXXXX',
  })
  phoneNumber: string;

  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoLeftHandUrl: string;

  @IsString()
  @IsUrl({
    host_whitelist: HOST_WHITELIST,
    protocols: ['https'],
    require_protocol: true,
  })
  @IsOptional()
  photoRightHandUrl: string;

  @IsDateString()
  @MinDate(new Date('1900-01-01'))
  @MaxDate(new Date())
  @IsOptional()
  dateOfBirthday: string;

  @IsInt()
  @IsNotEmpty()
  userId: number;

  @IsString()
  @IsNotEmpty()
  userName: string;
}
