const express= require('express')
const cors= require('cors')

const app =express()
app.use(cors())
app.use(express.json())

// Add this middleware to set Access-Control-Allow-Origin header
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS")
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization")
  next()
})

let tasks =[
     { id: 1, title: "Learn Redux", completed: false , priority: "high" },
  { id: 2, title: "Build Task Manager", completed: true,priority: "medium"},
]


//Routs
app.get("/tasks",(req,res)=>res.json(tasks))
app.post("/tasks",(req,res)=>{
    const newtask={id:Date.now(),...req.body};
    tasks.push(newtask)
    res.status(201).json(newtask)
})
app.put("/tasks/:id",(req,res)=>{
  const {id}=req.params
  tasks=tasks.map(t=>t.id==id?{...t,...req.body}:t)
  res.json({message:"Upadated"})
})
app.delete("/tasks/:id",(req,res)=>{
  const {id}=req.params;
  tasks=tasks.filter(t=>t.id!=id)
  res.json({message:"Deleted"})
})
app.listen(5000,"0.0.0.0",()=>console.log("API running on http://localhost:5000"))