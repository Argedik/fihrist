import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ContactsModule } from './contacts/contacts.module'
import { DrizzleModule } from './db/drizzle.module'
import { GroupsModule } from './groups/groups.module'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DrizzleModule, ContactsModule, GroupsModule],
})
export class AppModule {}
