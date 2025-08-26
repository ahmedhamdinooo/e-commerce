process.on('uncaughtException',(err)=>{
    console.log('uncaughtException',err);
    
})
import dotenvx from "@dotenvx/dotenvx";
dotenvx.config({ path: "./config/.env" });
import express from 'express'
import { dbConnection } from './src/database/dbConnection.js'
import morgan from 'morgan'
import { AppError } from './src/utils/AppError.js'
import { globalError } from './src/utils/glopalMiddlewareError.js'
import { allRequiers } from "./src/utils/index.js";
const app = express();
const port = process.env.PORT||4000
app.get('/', (req, res) => res.send('Hello World!'))
//middleware
app.use(express.json())
app.use(express.static('uploads'))
if(process.env.NODE_ENV==="development"){
app.use(morgan('dev'))
}

allRequiers(app)

// error route handeling middleware
app.all(/.*/,((req,res,next)=>{
next(new AppError(`canot find this route:${req.originalUrl} on server`,404))
}))
// global error handeling middleware
app.use(globalError)
dbConnection()
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
process.on('unhandledRejection',(err)=>{
    console.log('unhandledRejection',err);
    
})