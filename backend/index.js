const express=require("express");
const app=express();
require("dotenv").config();

app.use(express.json());


app.get("/",(req,res)=>{
console.log("This routed hitted")

})

const startServer=()=>{

const PORT =  process.env.PORT;

app.listen(PORT,()=>{

    console.log(`server started on port ${PORT}`)
})


}


startServer();

