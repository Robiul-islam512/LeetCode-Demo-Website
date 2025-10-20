import { request } from "express";
import mongoose,{Schema} from "mongoose";


const submissionSchema = new Schema(
    {
        user:{
            type:mongoose.Types.ObjectId,
            ref:"User",
            required:true,
        },
        problem:{
            type:mongoose.Types.ObjectId,
            ref:'Problem',
            required:true,
        },
        code:{
            type:String,
            required:true,
        },
        language:{
            type:String,
            enum:["Java","C++","Python3","C","JavaScript","TypeScrtipt"],
            required:true,
        },
        submitStatus:{
            type:String,
            enum:["Accept","Wrong Answer"],
            default:"Pending"
        },
        runTime:{
            type:Number,
            default:null,
        },
        memory:{
            type:Number,
            default:null
        }
    },
    {timestamps:true}
)

export const Submission = mongoose.model("Submission",submissionSchema);
