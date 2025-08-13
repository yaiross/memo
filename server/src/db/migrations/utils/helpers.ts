import * as pg from "pg";
import * as fs from 'fs';
import { dependencies } from './consts';

export function getPostgresDate(): string {
  const date = new Date();
  const year: number = date.getFullYear();
  const month: number = date.getMonth();
  const day: number = date.getDate();
  const postgresDate = `${year}-${month}-${day}`;
  return postgresDate;
}

export function getRandomColor(): string {
  const COLORS = {
    red: 'red',
    orange: 'orange',
    yellow: 'gold',
    green: 'green',
    blue: 'blue',
    purple: 'purple',
    brown: 'brown',
    pink: 'pink',
    silver: 'silver',
    turquoise: 'turquoise',
    burlywood: 'burlywood',
    cornflowerblue: 'cornflowerblue',
    darkolivegreen: 'darkolivegreen'
  };

  const numColors: number = Object.keys(COLORS).length;
  const randomInt: number = Math.floor(Math.random() * numColors);

  return Object.values(COLORS)[randomInt];
}

export async function connectDatabase(db: pg.Client): Promise<void> {
  try {
    await db.connect();
  } catch (err: any) {
    console.error('DB:', err);
  }
}

export async function disconnectDatabase(db: pg.Client): Promise<void> {
  try {
    await db.end();
    console.log('Disconnected from DB');
  } catch (err: any) {
    console.error(`DB: ${err}`);
  }
}

export async function fileCleanup(): Promise<void> {
  try {
    for (const dep in dependencies) {
      fs.unlink(dependencies[dep].path, (err: any) => {
        if (err) {
          console.error(`Could not delete build file: ${err}`);
        } else {
          console.log(`Build file ${dependencies[dep].name} deleted successfully`);
        }
      });
    }
  } catch (err: any) {
    console.error('FS:', err);
  }
}