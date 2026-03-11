require('dotenv').config();
const express = require('express')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const app = express();

app.use(cors({origin:'*'}))
app.use(bodyParser.json())
app.use(express.urlencoded({extended:true}))

//the length of the JWT_Token_Secret is directely proportional to the security of the data 
const JWT_Token_Secret=process.env.JWT_SECRET;

const portalUsers={
    "Aruna":{
        ID:1,
        name:'Aruna',
        role:'faculty',
        password:"myclz@888"
    },
    "Suvika":{
        ID:2,
        name:'Suvika',
        role:'faculty',
        password:"myclz@999"
    },
    "Nithin":{
        ID:3,
        name:'Nithin',
        role:'student',
        password:"aber@123"
    },
    "harsha":{
        ID:4,
        name:'harsha',
        role:'student',
        password:"student@222"
    }
}

//Middleware part for the role based access of the sensitive data
const authenticateFaculty=(req,res,next)=>{
try {
    let bearerToken=req.headers.authorization;
    console.log('Bearer Token from Client: ',bearerToken);
    if(!bearerToken || !bearerToken.startsWith('Bearer ')){
        res.status(401).send('Bearer Token Missing')
    }
    const token=bearerToken.split('Bearer ')[1]
    const decodedVersion=jwt.verify(token,JWT_Token_Secret)
    if(decodedVersion.user_role!=='faculty'){
        res.status(401).send('You are not authorized to see the data')
    }
    next();
    } catch (error) {

        return res.status(401).send('Invalid or Expired Token');

    }
};


app.get('/', (req, res) => {
    console.log('Console statement changed');
    res.send('Hi, this is the default route')
})

app.post('/login',(req,res)=>{
    const {username,password}=req.body;
    let user=portalUsers[username];
    console.log('User: ',user);
    if(user.password===password){
        const userPayload={
            user_ID:user.ID,
            user_role:user.role
        }

        const token=jwt.sign(userPayload,JWT_Token_Secret,{expiresIn:'10min'})
        res.status(200).send({message:'User sucessfully logedIN',token:token})
    }else{
        
        res.status(401).send('User login failed')
    }
})

app.get('/anyone-can-access',(req,res)=>{
    res.send("Welcome! anyone can access this route")
})

app.get('/students-attendance',authenticateFaculty,(req,res)=>{
    const students={
        'Nithin':'75%',
        'harsha':'85%'
    }
    res.status(200).send({data:students,message:'Only Faculty Can acccess this data'})
})

app.listen(process.env.PORT, () => {
    console.log('Server started running on port 3000')
})
