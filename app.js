const express = require("express");
const app = express()

app.use('/test',(req,res)=>{
res.send("Hello Server");
})

app.listen(7777,() => {
console.log("server listen successfully")
})