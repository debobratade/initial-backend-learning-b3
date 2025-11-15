const express = require('express')
const dotenv = require('dotenv')
const router = require('./route/route')

dotenv.config()

const app = express()

// Midlleware to parse the JSON
app.use(express.json())
app.use('/', router)


app.get('/', (req,res)=>{
    res.send("Hello! Your express is running successfully.")
})


app.post('/welcome', (req,res)=>{
    res.send("This is your post api.")
})




const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`Server run on ${PORT}`)
})



