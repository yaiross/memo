import * as StringHelpers from '@/utils/string-helpers';
import * as Config from "@/config";
import { DatabaseError } from "@/errors/errors";
import { Colors } from "@/generics/enums/color-enums";
import { randomInt } from "crypto";
import { Client, QueryResult } from 'pg';

export class DatabaseSession {
  private id: number;
  private client: Client;

  constructor() {
    this.id = randomInt(1_000_000);
    this.client = new Client(Config.DB_CONFIG.DB);
    this.client.connect();
    console.log(StringHelpers.logger(`DB CONNECTED (ID: ${this.id})`, Colors.YELLOW));
  }

  public async query(query: string): Promise<QueryResult<any>> {
    try {
      const result = await this.client.query(query);
      return result;
    } catch (e: any) {
      console.error(`Error: Executing query: ${query}`);
      throw new DatabaseError(e.message);
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await this.client.end();
      console.log(StringHelpers.logger(`DB CLOSED (ID: ${this.id})`, Colors.YELLOW));
    } catch (e: any) {
      console.error(`Error: Disconnecting from DB: ${e}`);
      throw new DatabaseError(e.message);
    }
  }
}