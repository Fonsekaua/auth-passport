import {Router} from "express";
import * as controller from "../controllers/index.js";

const app = Router();

app.get("/ping", controller.ping);

export default app;