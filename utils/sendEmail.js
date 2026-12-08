import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.userEmail,
    pass: process.env.EMAIL_PASS,
  },
});

const messageInfo = {
        from: process.env.userEmail,
        to: ["frankniyonkuru802@gmail.com"],
        subject: "Test Email",
        text: "This is a test email."
    }

const sendEmail=()=>{
    transporter.sendMail(messageInfo, (error, info) => {
        if (error) {
            console.log("Error sending email:", error);
        } else {
            console.log("Email sent successfully:", info.response);
        }
    });
}

export default sendEmail;
      