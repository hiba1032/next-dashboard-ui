import { Module } from '@nestjs/common';
import { AppController } from './app.controller'; 
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagModule } from './tag/tag.module';
import ormconfig from './ormconfig';
import { TagEntity } from './tag/tag.entity';
import { UserModule } from './user/user.module.'; // ✅ enlever le point
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [
    TypeOrmModule.forRoot(ormconfig),
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    TagModule,
    UserModule,          
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
