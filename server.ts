import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import {createServer as createViteServer} from 'vite';

const RECIPIENT_EMAIL = 'mayankchand9865@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SCOPES = new Set([
  'Web Application',
  'Mobile App (iOS & Android)',
  'End-to-End Product',
  'System Modernization',
]);

const ALLOWED_BUDGETS = new Set([
  '$5 – $10 (Website)',
  '$50 – $100 (Mobile App)',
  '$55 – $110 (Website + App)',
  'Custom Quote',
]);

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({limit: '64kb'}));

  app.post('/api/contact', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({error: 'Invalid inquiry payload.'});
      return;
    }

    const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
    const company =
      typeof body.company === 'string' && body.company.trim().length > 0
        ? stripHeaderBreaks(body.company).slice(0, 120)
        : 'Independent / Not specified';
    const scope = typeof body.scope === 'string' ? body.scope.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const brief = typeof body.brief === 'string' ? body.brief.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({error: 'Please enter your full name (2–100 characters).'});
      return;
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 160) {
      res.status(400).json({error: 'Please enter a valid work email address.'});
      return;
    }
    if (!ALLOWED_SCOPES.has(scope)) {
      res.status(400).json({error: 'Please select a valid project scope.'});
      return;
    }
    if (!ALLOWED_BUDGETS.has(budget)) {
      res.status(400).json({error: 'Please select a valid budget option.'});
      return;
    }
    if (brief.length < 15 || brief.length > 2500) {
      res.status(400).json({
        error: 'Please share a project overview between 15 and 2,500 characters.',
      });
      return;
    }

    const referenceId = `KST-${Math.floor(1000 + Math.random() * 9000)}`;
    const submittedAt = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpPort = Number(process.env.SMTP_PORT) || 587;

    let deliveryMode: 'smtp_sent' | 'direct_handoff' = 'direct_handoff';

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Kestrel Digital Inquiry" <${smtpUser}>`,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: `New Project Inquiry (${referenceId}): ${scope} — ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Submitted: ${submittedAt}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company}`,
            `Scope: ${scope}`,
            `Budget: ${budget}`,
            '',
            'Project Brief:',
            brief,
          ].join('\n'),
        });
        deliveryMode = 'smtp_sent';
      } catch (err) {
        console.error('SMTP delivery failed, falling back to direct handoff:', err);
        deliveryMode = 'direct_handoff';
      }
    }

    res.status(200).json({
      referenceId,
      recipient: RECIPIENT_EMAIL,
      deliveryMode,
      name,
      email,
      company,
      scope,
      budget,
      brief,
      submittedAt,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
