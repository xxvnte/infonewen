import { pool } from "../config/db.js";
import bcrypt from "bcrypt";

//here is a database data logic (model)

export const createUser = async (name, password) => {
  try {
    if (!name || !password) {
      return false;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const response = await pool.query(
      "INSERT INTO users (name, password) VALUES ($1, $2)",
      [name, hashedPassword]
    );

    if (!response.rowCount || response.rowCount === 0) {
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error:", error);
    return false;
  }
};

export const getAllUsers = async () => {
  try {
    const response = await pool.query("SELECT * FROM users");

    if (!response.rowCount || response.rowCount === 0) {
      return false;
    }

    return response.rows;
  } catch (error) {
    console.error("Error:", error);
    return false;
  }
};
