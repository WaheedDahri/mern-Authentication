import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
     host: "smtp.gmail.com",
    port: 587,       // TLS
  secure: false,   // true only if port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export default transporter;