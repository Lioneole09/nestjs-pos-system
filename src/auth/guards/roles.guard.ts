import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLE_KEY } from '../decorators/roles.decorator.js';
import { RequestWithUser } from '../interfaces/jwt-payload.interface.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLE_KEY, [
      context.getHandler,
      context.getClass,
    ]);

    if (!requiredRoles) {
      return true;
    }
    2;
    const { user } = context.switchToHttp().getRequest<RequestWithUser>();
    3;
    const isAllowed = requiredRoles.includes(user?.role ?? 'CASHIER');

    if (!isAllowed) {
      throw new ForbiddenException('You do not permission');
    }
    return true;
  }
}
