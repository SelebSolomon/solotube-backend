
import createdError from "../middlewares/error.js"
import Video from '../model/VideoModel.js'
import User from '../model/UserModels.js'

export const addVideo = async(req, res, next) => {
    const newVideo = new Video({userId: req.user.id, ...req.body})
try {
    const savedVideo = await newVideo.save()
    res.status(200).json(savedVideo)

} catch (error) {
    next(error)
}

}


export const updateVideo = async(req, res, next) => {
try {
    const video = await Video.findById(req.params.id)
    if(!video) return next(401, 'Video Not Found')
    if(req.user.id === video.userId) {
        const updatedVideo = await Video.findByIdAndUpdate(req.params.id, 
            { $set: req.body},
            {new: true}
        )
    res.status(200).json(updatedVideo)
    } else{
       return next(401, 'You Can Only Update Your Video')
    }
} catch (error) {
    next(error)
}


}

export const deleteVideo = async(req, res, next) => {

try {
     const video = await Video.findById(req.params.id)
    if(!video) return next(401, 'Video Not Found')
    if(req.user.id === video.userId) {
        await Video.findByIdAndDelete(req.params.id)
        res.status(200).json('Video Deleted')
    } else{
       return next(401, 'You Can Only Update Your Video')
    }

} catch (error) {
    next(error)
}
}


export const getVideo = async(req, res, next) => {

try {
    const video = await Video.findById(req.params.id)
    if(!video) return createdError(404, 'We didnt find any video')
    res.status(200).json(video)
} catch (error) {
    next(error)
}
}

export const addView = async(req, res, next) => {

try {
     await Video.findByIdAndUpdate(req.params.id, {$inc: {views: 1}})

     res.status(200).json({message: 'Views has been added'})
    
} catch (error) {
    next(error)
}
}

export const random = async(req, res, next) => {

try {
    const videos = await Video.aggregate([{$sample: {size: 40}}])
    res.status(200).json(videos)
} catch (error) {
    next(error)
}
}

export const trends = async(req, res, next) => {

try {
    const video = await Video.find().sort({views: -1})
    res.status(200).json(video)
} catch (error) {
    next(error)
}
}

export const sub = async(req, res, next) => {

try {
  
    const user = await User.findById(req.user.id)
    const subscribedUser = user.subscribedUsers


    const list = await  Promise.all(
        subscribedUser.map((channelId) => {
            return Video.find({userId: channelId})
        })
    )
    
res.status(200).json({
    message: 'Subscribed Videos',
    sucess: true,
    data: list.flat().sort((a,b) => b.createAt - a.createAt )
})


} catch (error) {
    next(error)
}
}


export const tags = async(req, res, next) => {
const tags = req.query.tags.split(",")
try {
    const video = await Video.find({tags: {$in: tags}}).limit(20)
    res.status(200).json(video)
} catch (error) {
    next(error)
}
}

export const search = async(req, res, next) => {
const query = req.query.q
try {
    const video = await Video.find({title: {$regex: query, $options: "i"}}).limit(40)
if (video.length === 0) {
  return res.status(404).json({ success: false, message: 'No Video Was Found' });
} 

res.status(200).json(video)
} catch (error) {
    next(error)
}
}
