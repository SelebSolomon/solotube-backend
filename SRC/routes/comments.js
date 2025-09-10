import express from 'express'
import {addComments, deleteComment, getComment, updateComment, } from '../controllers/comments.js'
import verifyToken from '../middlewares/verifyToken.js'


const commentRouter = express.Router()

commentRouter.post('/', verifyToken, addComments)
commentRouter.delete('/:id', verifyToken, deleteComment)
commentRouter.get('/:videoId', getComment)
commentRouter.put('/:id', verifyToken, updateComment)



export default commentRouter