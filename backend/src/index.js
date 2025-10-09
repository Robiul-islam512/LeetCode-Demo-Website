import express from 'express';
import 'dotenv/config'
import cors from 'cors';
import {testallProblems} from "./allproblems.js";
import * as test from "node:test";

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());

const USERS = [];

app.use(express.json({limit: '20kb'}));

const problemsTitle = Array.from(testallProblems.keys());
app.get('/api/problems', (req, res) => {
    // console.log(testallProblems.get());
    const problem = problemsTitle.map((title)=>{
        return (
            {
                problemsTitle:title,
                problemAcceptance: testallProblems.get(title)[0].acceptance,
                problemDifficulty: testallProblems.get(title)[0].difficulty,
            }
        );
    })
    res.json({
        problem
    });
})
app.get('/api/problems/:id', (req, res) => {
    const problemTitle = decodeURIComponent(req.params.id).toLowerCase();

    const problemDetails =
        {
            problemStatement: testallProblems.get(problemTitle)[0].problemStatement,
            problemExamples: testallProblems.get(problemTitle)[0].examples,
            problemConstraints: testallProblems.get(problemTitle)[0].constraints,
            problemWarning: testallProblems.get(problemTitle)[0].warning,
            problemDifficulty: testallProblems.get(problemTitle)[0].difficulty,
        }

    res.json(problemDetails);
})
app.post('/signup', (req, res) => {
    const {email,username,password} = req.body;
    if(!email || !username || !password){
        return res.status(400).json({message:"please enter all valid field"});
    }
    const emailExists = USERS.find(user => user.email === email);
    const usernameExists = USERS.find(user => user.username === username);
    if(emailExists){
        return res.status(409).json({
            message:"Email already exists",
        });
    }
    if(usernameExists){
        return res.status(409).json({
            message:"Username already exists",
        })
    }
    USERS.push({email,username,password});
    res.status(200).json({
        message:"Successfully registered user",
    })
})
app.post('/login', (req, res) => {
    const {email,username,password} = req.body;
    const emailOrUserName = email || username;
    if(!emailOrUserName || !password){
        return res.status(400).json({message:"please enter all valid field"});
    }
    const matchEmail = USERS.find((user)=>user.email === emailOrUserName);
    const matchUserName = USERS.find((user)=>user.username === emailOrUserName);
    const matchPassword = USERS.find((user)=>user.password === password);

    if(!matchEmail && !matchUserName){
        return res.status(400).json({message:"please enter all valid Information"});
    }
    if(!matchPassword){
        return res.status(400).json({message:"wrong password"});
    }
    if((matchEmail|| matchUserName) && matchPassword){
        return res.status(200).json({
            message:"Login Successfull",
        })
    }
})

app.get('/users', (req, res) => {
    res.status(200).send(USERS);
})

app.get('/hello', (req, res) => {
    res.send('Hello World!');
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})