import { config } from 'dotenv';
config({ quiet: true });

export const Config = {
    PORT: Number(process.env.PORT) || 3000,
    NODE_ENV: process.env.NODE_ENV ?? 'development',
};
