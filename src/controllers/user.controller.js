import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";


const registeruser = asyncHandler(async (req, res) => {
  // get details of user from frontend req.body
  //validation - not empty using conditions
  // check if user is already exist : username , email usinf db.findOne()
  // check for image , avatar
  //upload them to cloudinary just pass the localpath
  //create user object - create entry in db using User.create({schema names})
  //remove password and refreshtoken feild from response using select("-password -refreshToken")
  // check for user creation using if condition on usercreation
  // return res

  const { fullName, email, userName, password } = req.body;
  console.log("email:", email);
  console.log("password", password);
  if (
    [fullName, email, userName, password].some((feild) => feild?.trim() === "")
  ) {
    throw new ApiError(400, "fullName is requied");
  }

  const existedUser = User.findOne({
    $or: [{ userName }, { email }],
  });
  if (existedUser) {
    throw new ApiError(409, `User with ${userNmae} and ${email} exist `);
  }

  const avatarLocalPath = req.files?.avatar[0]?.path;
  const coverImageLocalpath = req.files?.coverImage[0]?.path;
  if (!avatarLocalPath) {
    throw new ApiError(400, "avatar image is requied");
  }

  const avatar = await uploadOnCloudinary(avatarLocalPath);
  const coverImage = await uploadOnCloudinary(coverImageLocalpath);
  if (!avatar) {
    throw new ApiError(400, "avatar file is requied");
  }

  const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    password,
    userNameL: userName.toLowerCase(),
  });

const createdUser=  await User.findById(user._id).select("-password -refreshToken");

if (!createdUser) {
    throw new ApiError(500,"something went wrong while registring the user")
}
return res.status(201).json(
    new ApiResponse(200,createdUser,"User register successfully")
)
});



export { registeruser };
