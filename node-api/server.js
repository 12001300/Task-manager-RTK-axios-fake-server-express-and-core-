const express= require('express')
const cors= require('cors')

const app =express()
app.use(cors())
app.use(express.json())

let tasks =[
     { id: 1, title: "Learn Redux", completed: false },
  { id: 2, title: "Build Task Manager", completed: true },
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
  const {id}=res.params;
  tasks=tasks.filter(t=>t.id!=id)
  res.json({message:"Deleted"})
})
app.listen(5000,()=>console.log("API running on http://localhost:5000"))