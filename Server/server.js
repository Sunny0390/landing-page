import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import { connectDB } from "./config/db.js"

import subscribeRoutes from "./routes/subscribeRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import contactRoutes from "./routes/contactRoutes.js"
import courseRoutes from "./routes/courseRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use("/api", subscribeRoutes)
app.use("/api", authRoutes)
app.use("/api", contactRoutes)
app.use("/api", courseRoutes)

app.get("/", (req,res)=>{
  res.send("Server running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`)
})