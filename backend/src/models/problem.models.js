import mongoose,{Schema} from "mongoose";


const problemSchema = new Schema(
    {
        title:{
            type:String,
            required:true,
            lowercase:true,
            index:true,
            trim:true,
            unique:true,
        },
        problemAcceptanceRate:{
            type:Number,
            required:true
        },
        problemDifficulty:{
            type:String,
            enum:["Easy","Medium","Hard"],
            required:true,
        },
        problemStatement:{
            type:String,
            required:true,
            lowercase:true,
            trim:true,
        },
        problemInput:{
                type:[String],
                required:true,
                trim:true
            }
        ,
        problemOutput:{
                type:[String],
                required:true,
                trim:true
            }
        ,
        problemExplanation:{
            type:String,
            required:true,
            trim:true,
        },
        problemConstraints:{
                type:[String],
                required:true,
                trim:true,
        },
        likes:[{
            type:mongoose.Types.ObjectId,
            ref:"User",
        }],
        submission:[{
            type:mongoose.Types.ObjectId,
            ref:"Submissoin",
        }]
        
    },
    {timestamps:true}
)

export const Problem = mongoose.model("Problem",problemSchema);