import { CorsOptions } from 'cors';

const defaultOrigins = ['http://localhost:5173', 'http://localhost:5174'];

const envOrigins = (process.env.FRONTEND_URL ?? '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

const whitelist = envOrigins.length > 0 ? envOrigins : defaultOrigins;

export const corsConfig: CorsOptions = {
    origin: function(origin, callback) {
        console.log(origin)
        if(!origin || whitelist.includes(origin)) {
            callback(null, true)
        } else {
            const error = new Error(`Origen no permitido por CORS: ${origin}`) as Error & { status?: number };
            error.status = 403;
            callback(error)
        }
    }
}