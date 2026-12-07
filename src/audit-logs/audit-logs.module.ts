import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Mongoose } from 'mongoose';
import { Auditlog } from './schemas/audit-log.schema.js';
import { AuditLogService } from './audit-logs.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Auditlog.name, schema: AuditLogService },
    ]),
  ],
  providers: [AuditLogService],
  exports: [AuditLogService],
})
export class auditLogModule {}
