
import mongoose  from "mongoose";



const CommentSchema = new mongoose.Schema({
      userId: {
        type: String,
        require: [true, "Name field is required"]
    }, 
      videoId: {
        type: String,
        require: [true, "Name field is required"]
    }, 
      desc: {
        type: String,
        require: [true, "Name field is required"]
    }, 

}, {timestamps: true}) 


const Comment = mongoose.model('Comment', CommentSchema)

export default Comment