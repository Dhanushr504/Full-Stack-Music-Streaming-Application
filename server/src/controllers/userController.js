import { db } from "../prisma/db.ts";

export async function getMe(req, res) {
  try {
    const user = await db.orm.public.User
      .where({ id: req.user.userId })
      .first();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name
      }
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}