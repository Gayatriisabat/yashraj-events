import express from 'express';
import cors from 'cors';
import { sendmailed } from './controller/sendmail.js';
import { emailLimiter } from './middleware/emaillimit.js';
import dotenv from 'dotenv'
dotenv.config()
const app= express();

app.use(express.json())

app.use(cors({
   origin:'http://localhost:3000'
}))
app.post('/send-mail',emailLimiter,sendmailed);
app.listen(process.env.PORT, (error)=>{
 if(error){
    console.error("ther is some server error" + error)
 }
 else{
    console.log("backend is running perfectly");
 }
})