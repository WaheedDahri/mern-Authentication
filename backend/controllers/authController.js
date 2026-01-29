// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken'
// import userModel from '../model/userModel';

// export const register = async (req, res) =>{
//     const {name, email, password} = req.body;

//     if (!name || !email || !password) {
//         return res.json({success: false, message: 'missing details'})
//     }

//     try {
//         const existingUser = await userModel.findOne({email})
//         if (existingUser) {
//         return res.json({success: false, message: 'missing details'})
//         }
//         const hashedPassword = await bcrypt.hash(password, 10)
//         const user = new userModel({name, email, password: hashedPassword});
//         await user.save();
//         const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'})
//         res.cookie('token', token {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 7 * 24 * 60 * 1000
//         })
//     } catch (error) {
//         res.json({success: false, message: error.message})
//     }
// }

// export const login = async (req, res) =>{
//     if (condition) {
        
//     }
//     try {
        
//     } catch (error) {
        
//     }
// }
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../model/userModel.js';

// JWT Helper
const createToken = (userId) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not defined");
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// REGISTER
export const register = async (req, res) => {
  try {
    if (!req.body) return res.status(400).json({ success: false, message: "Request body missing" });

    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "All fields required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    const token = createToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: { _id: user._id, name: user.name, email: user.email },
      token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    if (!req.body) return res.status(400).json({ success: false, message: "Request body missing" });

    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ success: false, message: "Invalid password" });

    const token = createToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: { _id: user._id, name: user.name, email: user.email },
      token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      expires: new Date(0),
      maxAge: 0
    });

    res.status(200).json({ success: true, message: "Logout successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
