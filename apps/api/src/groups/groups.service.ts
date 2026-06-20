import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import type { CreateGroupDto, UpdateGroupDto } from './dto/group.dto'
import { GroupsRepository } from './groups.repository'

@Injectable()
export class GroupsService {
  constructor(private readonly repo: GroupsRepository) {}

  findAll() {
    return this.repo.findAll()
  }

  create(dto: CreateGroupDto) {
    return this.repo.create(dto.name.trim())
  }

  async rename(id: number, dto: UpdateGroupDto) {
    const name = dto.name.trim()
    const existing = await this.repo.findByName(name)
    if (existing && existing.id !== id) {
      throw new ConflictException(`"${name}" grubu zaten var`)
    }
    const row = await this.repo.rename(id, name)
    if (!row) throw new NotFoundException(`Grup ${id} bulunamadı`)
    return row
  }

  async remove(id: number) {
    const row = await this.repo.remove(id)
    if (!row) throw new NotFoundException(`Grup ${id} bulunamadı`)
  }
}
