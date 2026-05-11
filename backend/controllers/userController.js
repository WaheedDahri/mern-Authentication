import userModel from "../model/userModel.js";

export const getUserData = async (req, res) => {
  try {

    // ✅ User id middleware se aani chahiye (JWT verify ke baad)
    const userId = req.userId;

    if (!userId) {
      return res.json({
        success: false,
        message: "Unauthorized access"
      });
    }

    // ✅ Database se user find karo (password ko hide karna important hai)
    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    return res.json({
      success: true,
      user
    });

  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};