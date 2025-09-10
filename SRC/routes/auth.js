import express from 'express'
import  { google, signin, signup }  from '../controllers/auth.js'


const authRouter = express.Router()


//CREATE USER
authRouter.post("/signup", signup)



//SIGNIN
authRouter.post('/signin', signin )



//SIGN IN USING GOOGLE
authRouter.post('/google', google )



export default authRouter