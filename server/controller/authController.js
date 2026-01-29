const bcript = require('bcrypt')
const jwt = require('jsonwebtoken');

const User = require('../models/User');

const signup = async(req, res) => {
    const  { name, email, password, role }   = req.body;        
    console.log(name, email, password);
    const checkEmail = await User.findOne({email:email})

    if(!checkEmail){
        const hashPass = await bcript.hash(password, 10);

        try {
            let newuser = new User({
                name: name,
                email: email,
                password: hashPass,
                role:role && role === 'admin' ? 'admin' : 'user',
            })
            saveuser = await newuser.save();

            const token = jwt.sign({ email: saveuser.email, id:saveuser._id }, process.env.SCRET_KY)

            res.json({ user:saveuser, token:token })
        } catch (error) {
            res.status(500).send(error.message)
        }
    }
    else{    
        
        res.status(400).json({message: "email alrady exists"})
    }
}


const singin = async(req, res) => {
    const  { email, password }   = req.body;      
    try {
    
    const checkUser = await User.findOne({ email:email });
    
    if(checkUser){

        const comparePassword = await bcript.compare( password, checkUser.password )

        if (comparePassword){        
            const token = jwt.sign({email: checkUser.email, id: checkUser._id}, process.env.SCRET_KY); 
            res.json({user:checkUser, token:token})

        } else {
            res.status(400).json({message:"password and email not mach"})
        }

        }else{
            res.status(404).json({message: "email not found"})
        }

    } catch (error) {
        res.status(500).send(error.message)
    }            

}


module.exports = {
    signup,
    singin,
}
