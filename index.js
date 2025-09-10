import express from 'express'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
dotenv.config()
import Database from './SRC/database/db.js'
const port = process.env.PORT
import userRouter from './SRC/routes/users.js'
import videoRouter from './SRC/routes/videos.js'
import commentRouter from './SRC/routes/comments.js'
import authRouter from './SRC/routes/auth.js'






const app = express()

app.use(cookieParser())
app.use(express.json())
app.use(bodyParser.urlencoded({extended: true}))

app.use("/api/auth" , authRouter)
app.use("/api/user" , userRouter)
app.use("/api/videos" , videoRouter)
app.use("/api/comment" , commentRouter)

app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Something wrong wrong'
return res.status(status).json({
    sucess: false,
    status,
        message
})
next()
})







app.listen(port, () => {
  try {
    Database()
    console.log(`App is running port ${port}`)
  } catch (error) {
    console.log(error.message + 'From server or mongoDB')
  }
})

