const express = require("express")
const app = express()
require("dotenv").config()
const PORT = process.env.PORT || 1000;

const cors = require("cors")


// app.use(cors())
app.use(cors(
{
    // origin:["http://localhost:5174","http://localhost:5173"]
    origin:process.env.FRONTEND_ORIGIN,
    credentials:true
}
))


app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.get("/",(req,res)=>{
    res.json({
        message:"Hello User"
    })
})

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
})