import { ApiProperty } from '@nestjs/swagger'

const LABELS = ['cep', 'ev', 'iş'] as const

export class PhoneDto {
  @ApiProperty({ enum: LABELS })
  label!: string

  @ApiProperty()
  number!: string
}

// Yanıt şekli — web/mobil domain'iyle birebir (groups = grup ADLARI).
export class ContactDto {
  @ApiProperty()
  id!: number

  @ApiProperty()
  ad!: string

  @ApiProperty()
  soyad!: string

  @ApiProperty({ type: [PhoneDto] })
  phones!: PhoneDto[]

  @ApiProperty()
  email!: string

  @ApiProperty()
  note!: string

  @ApiProperty({ type: [String] })
  groups!: string[]
}
