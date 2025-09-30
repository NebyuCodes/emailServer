import { RequestHandler } from "express";
import { sendEmail } from "../../../../../utils";
import { ISendEmails } from "../../../../../api/v1/resources/email/email.interfaces";

// Receive email to users
export const sendEmails: RequestHandler = async (req, res, next) => {
  try {
    const data = <ISendEmails>req.body;

    await sendEmail({
      customerData: data,
      from: data.email,
      subject: "Contact us message",
      message: data.message,
    });

    res.status(200).json({
      status: "SUCCESS",
      message:
        "Thank you for contacting us. We are reviewing your message. We will get back to you very soon.",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
