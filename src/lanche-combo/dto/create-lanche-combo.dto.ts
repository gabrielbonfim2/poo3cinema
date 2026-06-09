import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateLancheComboDto {
  @ApiProperty({ example: 'Combo 1' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Pipoca grande + refrigerante' })
  @IsString()
  descricao: string;

  @ApiProperty({ example: 25.0 })
  @IsNumber()
  valorUnitario: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  qtUnidade: number;

  @ApiProperty({ example: 25.0 })
  @IsNumber()
  subtotal: number;
}