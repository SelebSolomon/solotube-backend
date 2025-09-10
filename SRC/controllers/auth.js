import User from '../model/UserModels.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import  createdError  from '../middlewares/error.js'
const saltRounds = 10


//////// SIGNUP AUTHENTICATION //////////
 export const signup = async (req, res, next) => {
    

    try {
        const salt = bcrypt.genSaltSync(saltRounds);
        const hash = bcrypt.hashSync(req.body.password, salt)
        const newUser = await new User({...req.body , password:hash})

         await newUser.save()
        res.status(200).send('New USER HAS BEEN CREATED')
    } catch (err) {
        console.log(err)
      return  next(createdError(403, 'User already exits'))
    }
}


////// SIGNIN ///////// AUTHENTICATION //////
 export const signin = async (req, res, next) => {
        const {name, password} = req.body

        try {

            const user = await User.findOne({name})


            if(!user) return next(createdError(404, 'User Not Found'))

             const match = await bcrypt.compare(password, user.password);

             if(!match) return next(createdError(404, 'Wrong Credentials'))
                
                const token =  jwt.sign({id:user._id}, process.env.SECRET, {expiresIn: "7d"}) //add await
                const { password: _, ...userData } = user._doc;
               
               



            res.cookie("access_token", token, {
                httpOnly: true,
                secure: false, 
                sameSite: "strict",
            }).status(200).json({userData})

    } catch (err) {
        next(err)
    }
}

//////// GOOGLE AUTHENTICATION
 export const google = async (req, res, next) => {

    try {
        const salt = bcrypt.genSaltSync(saltRounds);
        const hash = bcrypt.hashSync(req.body.password, salt)
        const newUser = await new User({...req.body , password:hash})

         await newUser.save()
        res.status(200).send('New USER HAS BEEN CREATED')
    } catch (err) {
        next(err)
    }
}


