import { createUser, getAllUsers } from "../models/user.js";

// here is application logic (controller)

export const registerUser = async (req, res) => {
  const { name, password } = req.body;

  try {
    if (!name || !password) {
      return false;
    }

    const response = await createUser(name, password);

    if (!response) {
      return false;
    }

    res.status(200).json({
      success: true,
      message: "User successfully registered",
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Error when register user",
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const response = await getAllUsers();

    if (!response) {
      return false;
    }

    res.status(200).json({
      success: true,
      message: "Users successfully found",
      response,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: "Error when get users",
    });
  }
};
