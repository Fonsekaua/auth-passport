import {Router} from "express";
import * as controller from "../controllers/index.js";

const app = Router();

app.get("/ping", controller.ping);
app.post("/login", controller.login);
app.post("/register", controller.register);
app.get("/list", controller.findUsers);
export default app;