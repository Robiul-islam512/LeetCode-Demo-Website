import mongoose,{Schema} from "mongoose";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const UserSchema = new Schema(
    {
        email:{
            type:String,
            unique:true,
            trim: true,
            required:true
        },
        userName:{
            type:String,
            unique:true,
            trim:true,
            lowercase:true,
            index:true,
            required:true,
        },
        password:{
            type:String,
            required:[true,"password required"],
            trim:true,
        },
        role:{
            type:String,
            enum:["admin",'user'],
            default:'user'
        },
        refreshToken:{
            type:String,
        },
        profileImg:{
            type:String,
        },
        isPremium:{
            type:Boolean,
            default: false
        },
        problemSubmission:[
            {
                type: mongoose.Types.ObjectId,
                ref:"Submission"
            }
        ]
    },
    {timestamps:true}
)

// Hash encrypted password
UserSchema.pre('save',async function(next){
    if(!this.isModified("password"))return next();

    this.password = await bcrypt.hash(this.password,10);

    next();
})

// password validation
UserSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password,this.password);
}

// generate access token
UserSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            userName:this.userName,
            role: this.role
        },
        process.env.ACCESS_TOKEN_KEY,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

// generate refresh token 
UserSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            id: this._id
        },
        process.env.REFRESH_TOKEN_KEY,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}


UserSchema.index({email:1});
UserSchema.index({userName:1});

export const User = mongoose.model('User',UserSchema);