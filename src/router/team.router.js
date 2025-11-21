import controller from '../controller/team.controller.js';
import { Router } from "express";

const router = Router();

router
    .post('/', controller.create)

export default router;
