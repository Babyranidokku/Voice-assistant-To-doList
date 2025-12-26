const nodemailer = require("nodemailer");

const sendContactEmail = async (name, email, message) => {
  try {
    console.log("📧 Attempting to send email...");

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
      throw new Error("Missing email configuration");
    }

    // ✅ CORRECT FUNCTION NAME
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Voice Assistant App" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: "New Contact Message – Voice Assistant App",
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully");

    return { success: true };

  } catch (error) {
    console.error("❌ Email sending error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

module.exports = { sendContactEmail };
