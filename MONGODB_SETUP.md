# MongoDB Integration Guide

## Overview
MongoDB has been successfully integrated into the NestJS application using Mongoose ODM.

## Configuration

### Environment Variables
The MongoDB connection URI is configured in the `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/agents-ai
```

### Connection Details
- **Host**: localhost
- **Port**: 27017 (default MongoDB port)
- **Database**: agents-ai

## Project Structure

### Database Configuration
- `src/config/database.config.ts` - Database configuration with connection options

### Schemas
- `src/schemas/conversation.schema.ts` - Example schema for storing AI conversations

## Using MongoDB in Your Services

### 1. Define a Schema
Create a schema file in `src/schemas/`:

```typescript
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MyModelDocument = MyModel & Document;

@Schema({ timestamps: true })
export class MyModel {
  @Prop({ required: true })
  field1: string;

  @Prop()
  field2: string;
}

export const MyModelSchema = SchemaFactory.createForClass(MyModel);
```

### 2. Register Schema in Module
In your module file (or `app.module.ts`):

```typescript
import { MongooseModule } from '@nestjs/mongoose';
import { MyModel, MyModelSchema } from './schemas/mymodel.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MyModel.name, schema: MyModelSchema },
    ]),
  ],
  // ...
})
```

### 3. Use in Service
Inject the model in your service:

```typescript
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MyModel, MyModelDocument } from './schemas/mymodel.schema';

@Injectable()
export class MyService {
  constructor(
    @InjectModel(MyModel.name) private myModelModel: Model<MyModelDocument>,
  ) {}

  async create(data: any): Promise<MyModel> {
    const created = new this.myModelModel(data);
    return created.save();
  }

  async findAll(): Promise<MyModel[]> {
    return this.myModelModel.find().exec();
  }

  async findOne(id: string): Promise<MyModel> {
    return this.myModelModel.findById(id).exec();
  }

  async update(id: string, data: any): Promise<MyModel> {
    return this.myModelModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  async delete(id: string): Promise<MyModel> {
    return this.myModelModel.findByIdAndDelete(id).exec();
  }
}
```

## Example: Storing Conversations

The `Conversation` schema has been created as an example to store AI conversation history:

```typescript
{
  sessionId: string;      // Unique session identifier
  message: string;        // User's message
  response: string;       // AI's response
  model: string;          // Model used (e.g., 'gpt-4', 'claude')
  metadata?: object;      // Additional metadata
  createdAt: Date;        // Auto-generated timestamp
  updatedAt: Date;        // Auto-generated timestamp
}
```

### Using the Conversation Model

In any service where you want to log conversations:

```typescript
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Conversation, ConversationDocument } from './schemas/conversation.schema';

export class SomeService {
  constructor(
    @InjectModel(Conversation.name)
    private conversationModel: Model<ConversationDocument>,
  ) {}

  async logConversation(sessionId: string, message: string, response: string) {
    const conversation = new this.conversationModel({
      sessionId,
      message,
      response,
      model: 'gpt-4',
      metadata: { /* any additional data */ },
    });
    return conversation.save();
  }

  async getConversationHistory(sessionId: string) {
    return this.conversationModel
      .find({ sessionId })
      .sort({ createdAt: -1 })
      .exec();
  }
}
```

## Verifying MongoDB Connection

### Check if MongoDB is Running
```bash
docker ps | grep mongo
```

### Access MongoDB Shell
```bash
docker exec -it <container-name> mongosh
```

### View Databases
In MongoDB shell:
```javascript
show dbs
use agents-ai
show collections
```

## Troubleshooting

### Connection Refused
- Ensure MongoDB Docker container is running: `docker ps`
- Check the port mapping in Docker: MongoDB should be exposed on port 27017

### Authentication Issues
If your MongoDB requires authentication, update the URI in `.env`:
```
MONGODB_URI=mongodb://username:password@localhost:27017/agents-ai?authSource=admin
```

### Different Port
If MongoDB is running on a different port, update the URI:
```
MONGODB_URI=mongodb://localhost:PORT/agents-ai
```

## Resources

- [NestJS Mongoose Documentation](https://docs.nestjs.com/techniques/mongodb)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Docker Documentation](https://hub.docker.com/_/mongo)
