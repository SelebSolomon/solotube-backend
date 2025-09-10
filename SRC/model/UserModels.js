import mongoose  from "mongoose";


const UserSchema =  new mongoose.Schema({
    name: {
        type: String,
        require: [true, "Name field is required"],
        unique: true
    },
    email: {
        type: String,
        require: [true, "Email field is required"],
        unique: true
    },
    password: {
        type: String,
        require: [true, "Password field is required"],
    },
    img: {
        type: String,
    },
    subscribers: {
        type: Number,
        default: 0   
    },
    subscribedUsers: {
     type: [String]
    }

} , {timeStamp: true})


const User = mongoose.model('User', UserSchema)

export default User