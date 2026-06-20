import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_GUARD } from '@nestjs/core'
import { ApiKeyGuard } from './auth/api-key.guard'
import { ContactsModule } from './contacts/contacts.module'
import { DrizzleModule } from './db/drizzle.module'
import { GroupsModule } from './groups/groups.module'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DrizzleModule, ContactsModule, GroupsModule],
  providers: [{ provide: APP_GUARD, useClass: ApiKeyGuard }],
})
export class AppModule {}
