import { Application } from "express";
import email from "./email";
/**
 * @param {}
 * @returns {}
 */

export const v1 = (app: Application) => {
  app.use("/api/v1/email", email);
};
