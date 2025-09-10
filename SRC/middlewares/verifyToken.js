import jwt from 'jsonwebtoken'
import createdError from '../middlewares/error.js'



 const verifyToken = (req, res, next) => {
    const token = req.cookies.access_token

    if(!token) return next(createdError(401, 'You are not authenticated'))
    
    jwt.verify(token, process.env.SECRET, (err, user) => {
        if(err) return next(createdError(401, 'Authorization Invalid'))
            req.user = user
        
            next()
    })
}

export default verifyToken