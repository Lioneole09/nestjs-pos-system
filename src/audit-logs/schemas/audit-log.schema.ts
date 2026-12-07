import { HydratedDocument } from 'mongoose';
import { Prop } from '@nestjs/mongoose';

export type AuditlogDocument = HydratedDocument<Auditlog>;
export class Auditlog {
  @Prop({ required: true })
  metode!: string;

  @Prop({ required: true })
  url!: string;

  @Prop({ required: true })
  statuscode!: number;

  @Prop({ required: true })
  ipAddress!: string;

  @Prop({ required: true })
  userAgent!: string;
}
