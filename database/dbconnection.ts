import {Pool} from 'pg';
import 'dotenv/config';

export const db = new Pool({
    host: process.env.PG_DB_HOST,
    port: Number(process.env.PG_DB_PORT),
    database: process.env.PG_DB_NAME,
    user: process.env.PG_DB_USER,
    password: process.env.PG_DB_PASSWORD
})