const jwt = require('jsonwebtoken')

const authenticateUser = async (req, res, next) => {
    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) {
        //400(Bad Request) error code means that the refreshToken is missing from the client's side
        return res.status(400).json({message:"Invalid Request"})
    }

    try{   
        await jwt.verify(refreshToken, process.env.JWT_RF_SECRET, (err, decoded) => {
            if(err){
                return res.status(401).json({message:"Unauthorized token"})
            }
            req.body.userID = decoded.userID
            /*
            In req.body, we set userID as the _id in user of mongodb
            */
        })
    }
    catch(error){
        console.log(error)
        res.status(500).json({message: "Internal Server error"})
    }
        
    return next()
}

module.exports = {authenticateUser}