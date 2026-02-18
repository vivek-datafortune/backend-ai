import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SimpleChatbotController } from './01-langchain-basics/01-simple-chatbot.controller';
import { SimpleChatbotService } from './01-langchain-basics/01-simple-chatbot.service';
import { ToolsAgentsController } from './01-langchain-basics/02-tools-agents.controller';
import { ToolsAgentsService } from './01-langchain-basics/02-tools-agents.service';
import { ProductQAController } from './01-langchain-basics/03-product-qa.controller';
import { ProductQAService } from './01-langchain-basics/03-product-qa.service';
import { ProductSeederService } from './01-langchain-basics/03-product-qa.seeder';
import { databaseConfig } from './config/database.config';
import { Conversation, ConversationSchema } from './schemas/conversation.schema';
import { Product, ProductSchema } from './schemas/product.schema';

@Module({
  imports: [
    MongooseModule.forRoot(databaseConfig.uri, databaseConfig.options),
    MongooseModule.forFeature([
      { name: Conversation.name, schema: ConversationSchema },
      { name: Product.name, schema: ProductSchema },
    ]),
  ],
  controllers: [
    AppController,
    SimpleChatbotController,
    ToolsAgentsController,
    ProductQAController,
  ],
  providers: [
    AppService,
    SimpleChatbotService,
    ToolsAgentsService,
    ProductQAService,
    ProductSeederService,
  ],
})
export class AppModule {}
