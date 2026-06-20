import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class GroupDto {
  @ApiProperty()
  id!: number

  @ApiProperty()
  name!: string
}

export class CreateGroupDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name!: string
}

export class UpdateGroupDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name!: string
}
