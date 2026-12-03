import nodemailer from 'nodemailer'
import { transporter } from '../config/config.js';
import dotenv from 'dotenv';

dotenv.config();
export const senders= async({values,dates,enquiryFor,emailHTML})=>{
    try {
  const info = await transporter.sendMail({
    from: process.env.SMTP_USER, // sender address
    to: process.env.SMTP_RECIEVER, // list of recipients
     subject: `New ${values.eventType} Enquiry | ${values.name}`,
     text:`
New Enquiry - Yashraj Events

Name: ${values.name}
Phone: ${values.phone}
Email: ${values.email || "Not mentioned"}
Event: ${values.eventType}
Dates: ${dates?.join(", ") || "Not mentioned"}
Location: ${values.location || "Not mentioned"}
Guests: ${values.guests || "Not mentioned"}
Budget: ${values.budget || "Not mentioned"}
Additional Details: ${values.details || "Not mentioned"}
      `,
     html:emailHTML
  });
   
  console.log("Message sent: %s", info.messageId);
} catch (err) {
  console.error("Error while sending mail:", err);
}
}