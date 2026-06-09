import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Inception' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 'Um ladrão que rouba sonhos...' })
  @IsString()
  sinopse: string;

  @ApiProperty({ example: '14 anos' })
  @IsString()
  classificacao: string;

  @ApiProperty({ example: '2010-07-16T00:00:00.000Z' })
  @IsDateString()
  duracao: string;

  @ApiProperty({ example: 'Leonardo DiCaprio' })
  @IsString()
  elenco: string;

  @ApiProperty({ example: 'Ação' })
  @IsString()
  genero: string;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @IsDateString()
  dataInicioExibicao: string;

  @ApiProperty({ example: '2024-02-01T00:00:00.000Z' })
  @IsDateString()
  dataFinalExibicao: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  cinemaId: number;
}