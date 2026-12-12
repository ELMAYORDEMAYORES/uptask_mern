import express, { type ErrorRequestHandler } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import {corsConfig} from './config/cors';
import {connectDB} from './config/db';
import authRoutes from './routes/authRoutes';
import projectRoutes from './routes/proyectRoutes';


dotenv.config();

connectDB();

const app = express();
// app.use(cors(corsConfig));

//Logging
app.use(morgan('dev'))

//Leer datos de formularios
app.use(express.json());

//Rotes

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);


const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    if (err.status === 403) {
        res.status(403).json({ error: err.message });
        return;
    }
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
};

app.use(errorHandler);

export default app;