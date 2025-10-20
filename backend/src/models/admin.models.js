import mongoose,{Schema} from "mongoose";
import 'dotenv/config'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

// creating admin schema 
const adminSchema = new Schema(
    {
        adminName:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            index:true,
        },
        adminPassword:{
            type:String,
            required:true,
            trim:true,
        },
        addProblem:[
            {
                type:mongoose.Types.ObjectId,
                ref:"Problem",
            }
        ],
        deleteProblem:[
            {
                type:mongoose.Types.ObjectId,
                ref:"Problem",
            }
        ],
        updateProblem:[
            {
                type:mongoose.Types.ObjectId,
                ref:'Problem'
            }
        ],
        adminRefreshToken:{
            type:String,
        }

    },
    {timestamps:true}

)

// encrypt password
adminSchema.pre("save",async function(next){
    if(!this.isModified("adminPassword"))return next();

    this.adminPassword = await bcrypt.hash(this.adminPassword,10);
    next()
})

// generating adminrefreshtoken 
adminSchema.methods.generateAdminRefreshToken =  function(){
    return jwt.sign(
        {
            _id:this._id
        },
        process.env.ADMIN_REFRESH_TOKEN,
        {

            expiresIn:process.env.ADMIN_REFRESH_TOKEN_EXPIRAY
        }
    )
}

// generating admin access token
adminSchema.methods.generateAdminAccessToken =  function(){
    return jwt.sign(
        {
            _id:this._id,
        },
        process.env.ADMIN_ACCESS_TOKEN,
        {
            expiresIn:process.env.ADMIN_ACCESS_TOKEN_EXPIRAY
        }
    )
}

export const Admin = mongoose.model('Admin',adminSchema);