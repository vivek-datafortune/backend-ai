import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ConversationDocument = Conversation & Document;

@Schema({ timestamps: true })
export class Conversation {
  @Prop({ required: true })
  sessionId: string;

  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  response: string;

  @Prop()
  model: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);
