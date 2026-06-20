// Paylaşılan-secret kapısı (deploy). API_SECRET set ise `x-api-key` header'ı zorunlu.
// API_SECRET BOŞSA (local dev / e2e) açık geçer → mevcut testler/akış etkilenmez.
// NOT: secret SPA bundle'ında görünür → bot/rastgele erişimi keser, kararlı saldırgana karşı GERÇEK koruma değil.

import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

type ReqWithHeaders = { headers: Record<string, string | string[] | undefined> }

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(ctx: ExecutionContext): boolean {
    const secret = this.config.get<string>('API_SECRET')
    if (!secret) return true // local/dev: kapı yok
    const req = ctx.switchToHttp().getRequest<ReqWithHeaders>()
    if (req.headers['x-api-key'] !== secret) {
      throw new UnauthorizedException('Geçersiz API anahtarı')
    }
    return true
  }
}
