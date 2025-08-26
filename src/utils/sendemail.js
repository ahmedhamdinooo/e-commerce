import nodemailer from "nodemailer";
import env from "../../config/config.js";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465, // 465 للاتصال الآمن (SSL) أو 587 لو TLS
  secure: true, // لازم true مع port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // تجاهل الشهادة self-signed
  },
});

// نتحقق من الاتصال
transporter.verify((error, success) => {
  if (error) {
    console.error("TRANSPORTER ERROR:", error);
  } else {
    console.log("Server is ready to take messages ✅");
  }
});

const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: options.email,
      subject: options.subject,
      text: options.message,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: ", info.response);
  } catch (err) {
    console.error("SEND MAIL ERROR:", err);
    throw new Error("There was an error sending the email");
  }
};

export default sendEmail;
