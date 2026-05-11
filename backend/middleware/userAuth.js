// import jwt from "jsonwebtoken"

// const userAuth = async (req, res, next) =>{
//    const {token} = req.cookies;

//    if(!token) {

//    }
// }

import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    // Token check
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again."
      });
    }

    // Verify Token
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    if (!tokenDecode) {
      return res.json({
        success: false,
        message: "Invalid Token"
      });
    }

    // Attach userId to request
    req.userId = tokenDecode?.id;

    next();

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

export default userAuth;