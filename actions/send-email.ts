"use server"

interface SendEmailProps {
  to: string
  subject: string
  body: string
}

export async function sendEmail({ to, subject, body }: SendEmailProps) {
  // In a real application, you would integrate with an email service like SendGrid, Mailgun, or Resend here.
  // For this example, we'll just log the email details.

  console.log("--- Sending Email ---")
  console.log(`To: ${to}`)
  console.log(`Subject: ${subject}`)
  console.log(`Body: \n${body}`)
  console.log("---------------------")

  // Simulate a delay for sending the email
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return { success: true, message: `Email to ${to} with subject "${subject}" simulated successfully!` }
}
