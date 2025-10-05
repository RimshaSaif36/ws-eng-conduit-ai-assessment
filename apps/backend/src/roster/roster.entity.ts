import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity()
export class Roster {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;

  @Property()
  position!: string;

  @Property()
  department!: string;

  @Property()
  role!: string;

  @Property({ type: 'date' })
  joinedAt: Date = new Date();
}
