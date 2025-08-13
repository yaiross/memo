import dotenv from 'dotenv';
import { ClientConfig } from 'pg';

dotenv.config({ path: '../.env' });

interface Config {
  UPLOADS: {
    server: string;
    folder: string;
    nestedFolder: string;
  };
}

interface DBConfig {
  DB: ClientConfig,
  SERVER: {
    PORT: number;
  };
}

export const CONFIG: Config = {
  UPLOADS: {
    server: process.env.SQL_SERVER as string,
    folder: process.env.UPLOADS_FOLDER as string,
    nestedFolder: process.env.NESTED_UPLOADS_FOLDER as string
  }
};

export const DB_CONFIG: DBConfig = {
  DB: {
    port: Number(process.env.DB_PORT),
    host: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  SERVER: {
    PORT: Number(process.env.SERVER_PORT)
  }
};

export const CORS_ORIGIN: string | undefined = process.env.CORS_ORIGIN;