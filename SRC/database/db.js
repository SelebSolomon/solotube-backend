import mongoose  from "mongoose";
import dotenv from 'dotenv'
dotenv.config()



const Database = async () => {


    try {
        const conn = await mongoose.connect(process.env.MONGOURL)
        console.log('DB CONNECTED!  ' + conn.connection.name)

    } catch (error) {
        console.log(error.message + 'Mongodb')
    }
}

export default Database;