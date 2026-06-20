require('dotenv').config()

const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get("/twitter", (req, res)=> {
    req.send('hiteshdotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1> Please login at chai aur code </h1>')
})

app.get('/youtube', (req,res)=>{
    res.send('<h2> chai aur code</h2>')
})

app.listen(process.env.PORT, () => {
  console.log('Server is running on http://localhost:3000')
})