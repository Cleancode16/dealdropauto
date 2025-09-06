import { EmailContent, EmailProductInfo, NotificationType } from '@/types'
import nodemailer from 'nodemailer'

// Enum-like object (make sure NotificationType matches this)
export const Notification = {
  WELCOME: 'WELCOME',
  CHANGE_OF_STOCK: 'CHANGE_OF_STOCK',
  LOWEST_PRICE: 'LOWEST_PRICE',
  THRESHOLD_MET: 'THRESHOLD_MET',
} as const
 export const THRESHOLD_PERCENTAGE = 40
export const generateEmailBody = (product: EmailProductInfo, type: NotificationType) => {
 
  const shortenedTitle =
    product.title.length > 20 ? `${product.title.substring(0, 20)}...` : product.title

  let subject = ''
  let body = ''

  switch (type) {
    case Notification.WELCOME:
      subject = `Welcome to Deal Drop for ${shortenedTitle}`
      body = `
        <div>
          <h2>Welcome to Deal Drop🚀</h2>
          <p>You are now tracking ${product.title}.</p>
          <p>Here's an example of how you'll receive updates:</p>
          <div style="border: 1px solid #ccc; padding: 10px; background-color: #f8f8f8;">
            <h3>${product.title} is back in stock!</h3>
            <p>We're excited to let you know that ${product.title} is now back in stock.</p>
            <p>Don't miss out - <a href="${product.url}" target="_blank" rel="noopener noreferrer">buy it now</a>!</p>
            <img src="https://media.istockphoto.com/id/941698092/vector/stay-tuned-vector-illustration-on-white-background.jpg?s=612x612&w=0&k=20&c=6nc16Bi2IuzjGttXgq359BsxvV44jFiQg80ExwMpN8k=" alt="Product Image" style="max-width: 100%;" />
          </div>
          <p>Stay tuned for more updates on ${product.title} and other products you're tracking.</p>
        </div>
      `
      break

    case Notification.CHANGE_OF_STOCK:
      subject = `${shortenedTitle} is now back in stock!`
      body = `
        <div>
          <h4>Hey, ${product.title} is now restocked! Grab yours before they run out again!</h4>
          <p>See the product <a href="${product.url}" target="_blank" rel="noopener noreferrer">here</a>.</p>
        </div>
      `
      break

    case Notification.LOWEST_PRICE:
      subject = `Lowest Price Alert for ${shortenedTitle}`
      body = `
        <div>
          <h4>Hey, ${product.title} has reached its lowest price ever!!</h4>
          <p>Grab the product <a href="${product.url}" target="_blank" rel="noopener noreferrer">here</a> now.</p>
        </div>
      `
      break

    case Notification.THRESHOLD_MET:
      subject = `Discount Alert for ${shortenedTitle}`
      body = `
        <div>
          <h4>Hey, ${product.title} is now available at a discount more than ${THRESHOLD_PERCENTAGE}%!</h4>
          <p>Grab it right away from <a href="${product.url}" target="_blank" rel="noopener noreferrer">here</a>.</p>
        </div>
      `
      break

    default:
      throw new Error('Invalid notification type.')
  }

  return { subject, body }
}

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service:'gmail',
  port: 587, // ✅ Use correct port for Hotmail/Outlook
  auth: {
    user: 'dealdrop07@gmail.com',
    pass: process.env.EMAIL_PASSWORD,
  }})

// Send email
export const sendEmail = async (emailContent: EmailContent, sendTo: string[]) => {
  try {
    const mailOptions = {
      from: 'dealdrop07@gmail.com',
      to: sendTo.join(','), //  Ensure proper format
      subject: emailContent.subject,
      html: emailContent.body,
    }

    const info = await transporter.sendMail(mailOptions) 
    console.log('Mail sent:', info)
  } catch (err) {
    console.error('Error sending email:', err)
  }
}
