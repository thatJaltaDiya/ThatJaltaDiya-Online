import express from "express";
import { Router } from "express";

const router = express.Router();

router.get("/", (req, res) => {
  const exposeKey = req.headers["x-inspector-key"];
  if (!exposeKey || exposeKey !== process.env.ENV_EXPOSE_KEY) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
  return res.json({
    success: true,
    env: process.env,
  });
});

export default router;
