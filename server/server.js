import express from 'express'
const app = express()
import { connect } from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
const PORT = 4001
import router from './routes/expenseRoutes.js'
dotenv.config()

app.use(cors())
app.use(express.json())

//routes 
app.use('/api/expenses' , router)
//mongoDB connection
connect(process.env.MONGO_URI,{
    useNewUrlParser : true,
    useUnifiedTopology : true
})
.then(() => {
    console.log("Database Connected Successfully");
})
.catch((err) => {
    console.log("Databse is not connceted Well");   
})

app.listen(PORT , () => {
    console.log(`Server is connected at port ${PORT}`);
    
})
