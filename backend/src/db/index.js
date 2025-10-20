import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js';
import dotenv from 'dotenv';

dotenv.config({
    path: './.env'
})

const connectDB = async()=>{
    try {
        const connectionResponse = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        
        console.log(`MONGODB Connected !! Host ${connectionResponse.connection.host}`);
    } catch (error) {
        console.log('MONGODB Connectios ERROR:',error);
    }
}

export default connectDB;