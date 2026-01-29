const jwt = require('jsonwebtoken')

const uthUser = (req, res, next) =>{
    try {
        let token = req.headers.authorization;        
        if (token) {
            token = token.split(" ")[1];
            let user = jwt.verify(token, process.env.SCRET_KY);
            req.id = user.id;
        } else {
            res.json({message: "unauthroize User"});
        }

    next();
    } catch (error) {
        res.json(error);
    }
}


module.exports = uthUser;