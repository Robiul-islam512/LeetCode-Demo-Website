import express, { json, urlencoded } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './routes/user.routes.js'
import cookieParser from 'cookie-parser'

dotenv.config({
    path: './.env'
})

const app = express();

app.use(cors({
    credentials:true,
    origin: process.env.ORIGIN
}))

app.use(json());
app.use(urlencoded({extended:true,limit:'15kb'}));
app.use(cookieParser());

app.use('/api/users',userRouter);

export {app}