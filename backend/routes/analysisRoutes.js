import { Router } from "express";
import { createAnalysis, getAnalysis, getAllAnalyses } from "../controllers/analysisController.js";

const router = Router();

router.route("/:conversationId").get(getAnalysis).post(createAnalysis);
router.get("/", getAllAnalyses);

export default router;