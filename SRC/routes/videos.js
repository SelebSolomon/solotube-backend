import express from 'express'
import verifyToken from '../middlewares/verifyToken.js'
import { addVideo, addView, deleteVideo, getVideo, random, search, sub, tags, trends, updateVideo } from '../controllers/videos.js'

const videoRouter = express.Router()

// creating a video 

videoRouter.post('/', verifyToken, addVideo )
videoRouter.get('/find/:id', getVideo )
videoRouter.put('/:id', verifyToken, updateVideo )
videoRouter.delete('/:id', verifyToken, deleteVideo )
videoRouter.put('/views/:id', verifyToken, addView )
videoRouter.get('/trend', verifyToken, trends )
videoRouter.get('/random', verifyToken, random )
videoRouter.get('/sub', verifyToken, sub )
videoRouter.get('/tags', verifyToken, tags )
videoRouter.get('/search', verifyToken, search )




export default videoRouter