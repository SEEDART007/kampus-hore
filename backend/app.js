require('dotenv').config();
const express = require('express')
const dbConfig = require('./db/dbConfig')
const cors = require('cors')
const jobRouter = require('./routes/jobRoutes')
const userRouter = require('./routes/userRoutes')
const app = express();

app.use(cors())


app.use("/api/v1/jobs",jobRouter)

app.use("/api/v1/users",userRouter)

const port = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('Hello World!')
})



app.listen(port, async() => {
    await dbConfig();
    console.log("listening")
})
