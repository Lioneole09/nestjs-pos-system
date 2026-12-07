import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Auditlog, AuditlogDocument } from './schemas/audit-log.schema.js';

@Injectable()
export class AuditLogService {
  constructor(
    @InjectModel(Auditlog.name)
    private readonly auditLogModel: Model<AuditlogDocument>,
  ) {}

  async createLog(logData: Partial<Auditlog>): Promise<Auditlog> {
    const newLog = new this.auditLogModel(logData);
    return newLog.save();
  }
}
