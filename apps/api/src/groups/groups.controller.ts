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
import { CreateGroupDto, GroupDto, UpdateGroupDto } from './dto/group.dto'
import { GroupsService } from './groups.service'

@ApiTags('groups')
@Controller('groups')
export class GroupsController {
  constructor(private readonly service: GroupsService) {}

  @Get()
  @ApiOperation({ operationId: 'listGroups' })
  @ApiOkResponse({ type: [GroupDto] })
  findAll(): Promise<GroupDto[]> {
    return this.service.findAll()
  }

  @Post()
  @ApiOperation({ operationId: 'createGroup' })
  @ApiCreatedResponse({ type: GroupDto })
  create(@Body() dto: CreateGroupDto): Promise<GroupDto> {
    return this.service.create(dto)
  }

  @Put(':id')
  @ApiOperation({ operationId: 'renameGroup' })
  @ApiOkResponse({ type: GroupDto })
  rename(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGroupDto): Promise<GroupDto> {
    return this.service.rename(id, dto)
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ operationId: 'deleteGroup' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id)
  }
}
