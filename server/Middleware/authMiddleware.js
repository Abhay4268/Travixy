// import User from "../Models/User.js";

// //Middleware to check if user is authenticated
// export const protect = async (req, res, next) => {
//     const { userId } = await req.auth();
//     console.log("req.auth =", req.auth);
//     console.log("userId = " ,userId?.userId)
//     console.log("Authorization =", req.headers.authorization);
//     if(!userId){
//         res.json({success: false, message: "not authenticated"})
//     }
//     else{
//         const user = await User.findById({userId});
//         req.user = user;
//         console.log(user);

//         next()
//     }

// }

import User from "../Models/User.js";

export const protect = async (req, res, next) => {
  // Get auth object from Clerk
  const auth = await req.auth();
  // Get userId
  const { userId } = auth;
  if (!userId) {
    return res.json({
      success: false,
      message: "Not authenticated",
    });
  }
  const user = await User.findById(userId);
  req.user = user;
  next();
  
};
