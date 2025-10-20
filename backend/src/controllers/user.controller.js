import { AsyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";
import bcrypt from 'bcrypt';

const generateAccessAndRefreshToken = async(userId)=>{
    try {
        const user = await User.findById(userId);
    
        const accessToken =  user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
    
        user.refreshToken = refreshToken;
        // await User.save({validBeforeSave:false});
    
        return {accessToken,refreshToken}
    } catch (error) {
        throw new ApiError(500,"Somthing went wrong while creating access and refresh token");
    }
}

const option = {
    httpOnly:true,
    secure:true,
}

const userRegister = AsyncHandler(
  async(req,res)=>{
    // 1.take all required(email,username,password) filed->if not throw an error
    // 2.check already exists(email(unique),username(unique)) or not->if exists then throw an error
    // 3.take profile img ->if not throw an error
    // 4.upload on cloudinary
    // 5.save on db 
    // taking user data from req.body
    const {email,userName,password} = req.body;

    // console.log(req.body);
    if(!email || !userName || !password){
        throw new ApiError(400,"All Field Required");
    }

    // checking user already exists or not
    const userExists = await User.findOne(
        {
            $or:[{email},{userName}]
        }
    )

    if(userExists){
        throw new ApiError(409,"User Already Exists.Try new one");
    }

    const profileLocalFilePath = req.file?.path;
    if(!profileLocalFilePath){
        throw new ApiError(400,"Profile Image is missing");
    }

    const profileImgCloudinaryPath = await uploadOnCloudinary(profileLocalFilePath);

    const user = await User(
        {
            email,
            userName:userName.toLowerCase(),
            password,
            profileImg:profileImgCloudinaryPath?.url || "",
            role:'user',
            isPremium:false,
            problemSubmission:[],
        }
    )

    await user.save();

    const createdUser = await User.find(user._id).select("-password")

    if(!createdUser){
        throw new ApiError(500,"Somthing Went wrong while regstration.Please Try Again.Sorry ^-^");
    }
    
    console.log("User:",createdUser);
    return res.status(200)
    .json(
        new ApiResponse(200,{createdUser},"Registration Successfull")
    )
  }  
);

const userLogin = AsyncHandler(
    async(req,res)=>{
        /*
        ------login algorithm-----
            1.get all required fileds->email | username ,password
            2.check all fileds you have got->if not throw an error
            3.check password->
                1.compare with registration encrypted password with login registration password 
                    ->if passwrod wrong then throw  an error
            4.generate access and refresh token
            5.save refresh and access with cookies and save refresh token on db
            6.sent user loggedIn details accept password
        */
      
        const {email,userName,password} = req.body;

        if(!(email || userName) || !password){
            throw new ApiError(409,"All fileds are required");
        }

        // checking for user 
        const user = await User.findOne(
            {
                $or:[{email},{userName}]
            }
        )
        // if user not found 
        if(!user){
            throw new ApiError(404,"Invalid user.Please Login or registration first.");
        }

        // checking login encrypted password and register encrypted password
        const isPasswordValid = await user.isPasswordCorrect(password);

        // for wrong password
        if(!isPasswordValid){
            throw new ApiError(400,"Wrong Password.");
        }

        // generating access and refreshToken
        const {accessToken,refreshToken} = await generateAccessAndRefreshToken(user?._id);

        // console.log("Access Token:",accessToken);
        // console.log("Refresh Token:",refreshToken);

        const loggedInDetails = await User.findById(user?._id).select("-password -refreshToken -role");

        console.log(loggedInDetails);
        return res.status(200)
        .cookie("accessToken",accessToken)
        .cookie("refreshToken",refreshToken)
        .json(
            new ApiResponse(
                200,
                {
                    user:loggedInDetails,
                    refreshToken,
                    accessToken,
                },
                "User Logged In Successfull"
            )
        )
        
    }
)

// const demoTest = AsyncHandler(
//     async(req,res)=>{
//         res.send("Hello world!");
//     }
// )

export {
    userRegister,
    userLogin,
};