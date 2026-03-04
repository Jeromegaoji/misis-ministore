import nodemailer from "nodemailer";
import { OrderFormData } from "@/types";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendOrderEmail(data: OrderFormData): Promise<boolean> {
  try {
    const itemsList = data.items
      .map(
        (item) =>
          `<li style="margin-bottom: 8px; font-size: 14px;"><strong>${item.name}</strong> (${item.priceLabel}) x ${item.quantity}</li>`,
      )
      .join("");

    const html = `
      <div style="font-family: 'Jost', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3a2535;">
        <div style="text-align: center; padding: 24px; background: linear-gradient(135deg, #fce8f2 0%, #f5edf7 100%); border-radius: 12px; margin-bottom: 24px;">
          <h1 style="font-family: 'Cormorant Garamond', serif; font-size: 28px; margin: 0; color: #c4607f;">🎀 New Order Received</h1>
        </div>
        
        <div style="background: #f5f0f4; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
          <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #8a6070;">Customer Details</h3>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Name:</strong> ${data.name}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Phone:</strong> ${data.phone}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Address:</strong> ${data.address}</p>
          ${data.notes ? `<p style="margin: 6px 0; font-size: 14px;"><strong>Notes:</strong> ${data.notes}</p>` : ""}
        </div>

        <div style="background: #f5f0f4; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
          <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #8a6070;">Order Items</h3>
          <ul style="margin: 0; padding-left: 20px;">${itemsList}</ul>
        </div>

        <div style="text-align: center; font-size: 12px; color: #8a6070; border-top: 1px solid #d8d8e0; padding-top: 16px;">
          <p>This is an automated message from Misi's MiniStore. Please reach out to the customer shortly to confirm the order.</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL,
      to: process.env.STORE_OWNER_EMAIL,
      subject: `🎀 New Order from ${data.name}`,
      html,
    });

    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}
