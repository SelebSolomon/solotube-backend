
import createdError from "../middlewares/error.js"
import User from '../model/UserModels.js'
import Video from "../model/VideoModel.js";



export const updateUser = async (req, res, next) => { 
 



    if (req.params.id.toString() === req.user.id.toString()) {
        try {
            const updatedUser = await User.findByIdAndUpdate(
                req.params.id,
                { $set: req.body },
                { new: true }
            );
            res.status(200).json(updatedUser);
        } catch (error) {
            next(error);
        }
    } else {
        return next(createdError(403, "You can update only your own account"));
    }
};




export const deleteUser =  async (req, res, next) => { 
     if(req.params.id === req.user.id){
            try {
                const deletedUser = await User.findByIdAndDelete(req.params.id)
                    res.status(200).json(`deleted user ${deletedUser.name}`)
            } catch (error) {
                next(error)
            }
    } else{
            return next(createdError(403, 'You can only delete only your own account'))
    }
}

export const getUser = async (req, res, next) => { 

     try {
        const getUser = await User.findById(req.params.id)
        if(!getUser) return next(createdError(403, 'User Not Found'))

        res.status(200).json(getUser)

     } catch (error) {
        next(404, 'NO user exists')
    }
}

export const subscribe = async (req, res, next) => { 
    try {
        
        await User.findByIdAndUpdate(req.user.id, {
            $push: {subscribedUsers: req.params.id}
        })
        await User.findByIdAndUpdate(req.params.id, {
            $inc: {subscribers: 1}
        })

        res.status(200).json('Subcribed Successfully')
    } catch (error) {
        console.log(error)
     next(createdError(401, 'Something went wrong'))   
    }
}

export const unsubscribe = async (req, res, next) => { 
      try {
        
        await User.findByIdAndUpdate(req.user.id, {
            $pull: {subscribe: req.params.id}
        })
        await User.findByIdAndUpdate(req.params.id, {
            $inc: {subscribedUsers: -1}
        })

        res.status(200).json('Unsubcribed Successfully')
    } catch (error) {
        console.log(error)
     next(createdError(401, 'Something went wrong'))   
    }
}

export const like = async (req, res, next) => { 
    const id = req.user.id

    const videoId = req.params.videoId

    try {

      const updatedVideo =  await Video.findByIdAndUpdate(videoId, {
            $addToSet:{likes:id},
            $pull:{dislikes:id},
        }, { new: true })

         if (!updatedVideo) return next(createdError(404, "Video not found"));

    res.status(200).json(updatedVideo);
    } catch (error) {
        next(error)
    }
    
}

export const dislike = async (req, res, next) => { 
      const id = req.user.id
      const videoId = req.params.videoId

    try {

     const updatedVideo =   await Video.findByIdAndUpdate(videoId, {
            $addToSet:{dislikes:id},
            $pull:{likes:id},
        },   { new: true }

    )
 if (!updatedVideo) return next(createdError(404, "Video not found"));

    res.status(200).json(updatedVideo);        
    } catch (error) {
        next(error)
    }
}

