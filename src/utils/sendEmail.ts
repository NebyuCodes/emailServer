import nodemailer, { Transport, TransportOptions } from "nodemailer";
import { configs } from "../config";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { ISendEmails } from "../api/v1/resources/email/email.interfaces";

export const sendEmail = async (data: {
  customerData: ISendEmails;
  message: string;
  subject: string;
  from: string;
}) => {
  try {
    const transporter = nodemailer.createTransport({
      host: configs.email.host,
      port: configs.email.port,
      secure: true,
      auth: {
        user: configs.email.user,
        pass: configs.email.password,
      },
      tls: {
        rejectUnauthorized: false,
      },
    } as SMTPTransport.Options);

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color:#4CAF50;">New Contact Message</h2>
      <p><b>Name:</b> ${data.customerData.firstName} ${
      data.customerData.lastName
    }</p>
      ${
        data.customerData.phoneNumber
          ? `<p><b>Phone:</b> ${data.customerData.phoneNumber}</p>`
          : ""
      }
      <p><b>Message:</b></p>
      <div style="background:#f9f9f9; padding:15px; border-radius:5px;">
        ${data.message}
      </div>
      <p style="margin-top:20px; font-size:12px; color:#777;">
        This email was generated from your contact form.
      </p>
    </div>
  `;

    const info = await transporter.sendMail({
      from: data.from,
      to: configs.email.user,
      subject: data.subject,
      text: data.message,
      html: htmlContent,
    });
  } catch (error) {
    console.error(error);
  }
};
