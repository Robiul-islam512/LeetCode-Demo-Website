import express from 'express';
import { app } from './app.js';
import connectDB from './db/index.js';

const port = process.env.PORT

connectDB()
.then(()=>{
    app.listen(port,()=>{
        console.log(`http://localhost:${port}`)
    })
    app.on('error',(error)=>{
        console.log('DB and Express ERROR:',error);
    })
})
.catch((error)=>{
    console.log('DB ERROR: ',error);
})


