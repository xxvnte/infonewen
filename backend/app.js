import express from "express";
import userRouter from "./routes/user.js";

const app = express();

const port = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(userRouter);

app.listen(port, () => {
  console.log(`Server running in: ${port}`);
});
