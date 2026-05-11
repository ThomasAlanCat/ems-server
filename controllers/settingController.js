import User from "../models/User.js";
import bcrypt from "bcrypt";

const changePassword = async (req, res) => {
  const userId = req.user._id;
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    if (!userId || !oldPassword || !newPassword) {
      return res
        .status(400)
        .json({ success: false, error: "All fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res
        .status(400)
        .json({
          success: false,
          error: "New password and confirmation do not match",
        });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, error: "user not found error" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res
        .status(404)
        .json({ success: false, error: "Wrong old password" });
    }

    // Hash & Update
    const hashPassword = await bcrypt.hash(newPassword, 10);
    await User.findByIdAndUpdate({ _id: userId }, { password: hashPassword });

    return res.status(201).json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, error: "setting error" });
  }
};

export { changePassword };
