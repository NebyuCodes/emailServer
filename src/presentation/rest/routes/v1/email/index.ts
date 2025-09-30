import { Router } from "express";
const router = Router();

import { validator } from "../../../middlewares";

import { SendEmailDto } from "../../../../../api/v1/resources/email/dtos/sendEmail.dto";

import { sendEmails } from "./controller";

router.post("/", validator(SendEmailDto), sendEmails);

export default router;
