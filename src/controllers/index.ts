import type { RequestHandler } from "express";
import dotend from "dotenv";
dotend.config();

const ping: RequestHandler = (req,res) => {
    res.status(200).json({pong:true});
}

export {
    ping,
}