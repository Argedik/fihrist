import { Injectable, NotFoundException } from '@nestjs/common'
import { ContactsRepository } from './contacts.repository'
import type { ContactDto } from './dto/contact.dto'
import type { CreateContactDto, UpdateContactDto } from './dto/create-contact.dto'

@Injectable()
export class ContactsService {
  constructor(private readonly repo: ContactsRepository) {}

  findAll(): Promise<ContactDto[]> {
    return this.repo.findAll()
  }

  create(dto: CreateContactDto): Promise<ContactDto> {
    return this.repo.create(dto)
  }

  async update(id: number, dto: UpdateContactDto): Promise<ContactDto> {
    const updated = await this.repo.update(id, dto)
    if (!updated) throw new NotFoundException(`Kişi ${id} bulunamadı`)
    return updated
  }

  async remove(id: number): Promise<void> {
    const ok = await this.repo.remove(id)
    if (!ok) throw new NotFoundException(`Kişi ${id} bulunamadı`)
  }
}
