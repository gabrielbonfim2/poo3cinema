import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt } from 'class-validator';

export class CreateSessaoDto {
  @ApiProperty({ example: '2024-01-01T18:00:00.000Z' })
  @IsDateString()
  horarioExibicao: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  filmeId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  salaId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  cinemaId: number;
}