import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { RosterService } from './roster.service';
import { RosterController } from './roster.controller';
import { Roster } from './roster.entity';

@Module({
  imports: [MikroOrmModule.forFeature([Roster])], // ✅ gives EntityManager context
  controllers: [RosterController],
  providers: [RosterService],
})
export class RosterModule {}
