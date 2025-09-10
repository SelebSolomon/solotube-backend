import mongoose  from "mongoose";


const VideoSchema =  new mongoose.Schema({
    userId: {
        type: String,
        require: [true, "Name field is required"]
    }, 
    title: {
            type: String,
            require: [true, "Name field is required"]
        }, 
    desc: {
            type: String,
            require: [true, "Name field is required"]
        }, 
    imgUrl: {
        type: String,
        require: [true, "Name field is required"]
    }, 
    videoUrl: {
        type: String,
        require: [true, "Name field is required"]
    }, 
    views: {
        type: Number,
        default: 0
    }, 
    tags: {
        type:[String]

    },
      likes: {
        type:[String],
        default: []
    },
      dislikes: {
        type:[String],
        default: []
    }




} , {timestamps: true})


const Video = mongoose.model('Video', VideoSchema)

export default Video