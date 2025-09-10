import express from 'express'
import { deleteUser, dislike, getUser, like, subscribe, unsubscribe, updateUser } from '../controllers/users.js'
import  verifyToken  from '../middlewares/verifyToken.js'

const userRouter = express.Router()


// update user 

userRouter.put("/:id", verifyToken, updateUser)
// delete user
userRouter.delete("/:id",verifyToken, deleteUser)


// get a user
userRouter.get("/find/:id", getUser)


// subscribe a user
userRouter.put("/sub/:id",verifyToken, subscribe)


//unsubscribe a user
userRouter.put("/unsub/:id", verifyToken, unsubscribe)


// like a video 
userRouter.put("/like/:videoId", verifyToken, like)


//unlike a video
userRouter.put("/dislike/:videoId", verifyToken, dislike)





export default userRouter