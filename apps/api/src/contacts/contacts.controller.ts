import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common'
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { ContactsService } from './contacts.service'
import { ContactDto } from './dto/contact.dto'
import { CreateContactDto, UpdateContactDto } from './dto/create-contact.dto'

@ApiTags('contacts')
@Controller('contacts')
export class ContactsController {
  constructor(private readonly service: ContactsService) {}

  @Get()
  @ApiOperation({ operationId: 'listContacts' })
  @ApiOkResponse({ type: [ContactDto] })
  findAll(): Promise<ContactDto[]> {
    return this.service.findAll()
  }

  @Post()
  @ApiOperation({ operationId: 'createContact' })
  @ApiCreatedResponse({ type: ContactDto })
  create(@Body() dto: CreateContactDto): Promise<ContactDto> {
    return this.service.create(dto)
  }

  @Put(':id')
  @ApiOperation({ operationId: 'updateContact' })
  @ApiOkResponse({ type: ContactDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateContactDto,
  ): Promise<ContactDto> {
    return this.service.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ operationId: 'deleteContact' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id)
  }
}
