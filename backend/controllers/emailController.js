// controllers/emailController.js
import { createTransporter } from '../services/emailService.js';
import { generatePaperHtml } from '../utils/generatePaperHtml.js';

export const sendPaperEmail = async (req, res) => {
  try {
    const { to, subject = 'ExamGenie Paper', text = '', html = '', attachments = [], questions } = req.body;
    if (!to) return res.status(400).json({ ok: false, message: 'Recipient (to) required' });

    const transporter = createTransporter();

    let emailHtml = html;
    if ((!emailHtml || emailHtml.trim() === '') && Array.isArray(questions) && questions.length > 0) {
      emailHtml = generatePaperHtml({ title: subject, questions });
    }

    const parsedAttachments = (attachments || []).map(att => {
      if (!att) return null;
      if (att.content && att.filename) {
        return { filename: att.filename, content: Buffer.from(att.content, 'base64') };
      }
      if (att.path) {
        return { filename: att.filename || att.path.split('/').pop(), path: att.path };
      }
      return null;
    }).filter(Boolean);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html: emailHtml,
      attachments: parsedAttachments
    };

    await transporter.sendMail(mailOptions);
    return res.json({ ok: true, message: 'Email sent' });
  } catch (err) {
    console.error('sendPaperEmail error:', err);
    return res.status(500).json({ ok: false, message: 'Failed to send email', error: err.message });
  }
};
