import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { IsArray, IsIn, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator'

const LABELS = ['cep', 'ev', 'iş'] as const

export class PhoneInput {
  @ApiProperty({ enum: LABELS })
  @IsIn(LABELS)
  label!: string

  @ApiProperty()
  @IsString()
  number!: string
}

export class CreateContactDto {
  @ApiProperty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Ad alanı zorunludur.' })
  ad!: string

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  soyad?: string

  @ApiPropertyOptional({ type: [PhoneInput] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhoneInput)
  @IsOptional()
  phones?: PhoneInput[]

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  email?: string

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  note?: string

  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  groups?: string[]
}

// PUT tam değiştirme — create ile aynı şekil.
export class UpdateContactDto extends CreateContactDto {}
