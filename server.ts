import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const ALLOWED_SERVICES = new Set([
  'Business Website',
  'E-commerce Website',
  'Website Redesign',
  'AI Solutions',
  'Landing Page',
  'UGC Videos',
  'Thumbnail Design',
  'Other',
]);

interface InquiryRecord {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectDescription: string;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 160) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower === '0.0.0.0' ||
    lower === '::1'
  ) {
    return true;
  }

  const ipType = net.isIP(lower);
  if (ipType === 4) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
  }

  if (ipType === 6) {
    if (lower === '::1' || lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) {
      return true;
    }
  }

  return false;
}

async function persistInquiry(record: InquiryRecord): Promise<void> {
  const dataDir = path.resolve(process.cwd(), 'data');
  await fs.mkdir(dataDir, { recursive: true });
  const targetFile = path.resolve(dataDir, 'inquiries.json');

  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: InquiryRecord[] = [];
  try {
    const raw = await fs.readFile(targetFile, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(targetFile, JSON.stringify(existing, null, 2), 'utf-8');
}

async function forwardWebhookIfConfigured(record: InquiryRecord): Promise<void> {
  const webhookRaw = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!webhookRaw) {
    return;
  }

  try {
    const parsed = new URL(webhookRaw);
    if (parsed.protocol !== 'https:' || isPrivateOrLoopbackHost(parsed.hostname)) {
      return;
    }

    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'diginest.inquiry.created',
        data: record,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Webhook forwarding is secondary; primary local persistence already succeeded.
  }
}

function getBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fallback to request host below.
    }
  }

  const proto = req.protocol === 'https' ? 'https' : 'http';
  const rawHost = req.get('host') || `localhost:${PORT}`;
  const safeHost = rawHost.replace(/[^a-zA-Z0-9.\-:]/g, '');
  return `${proto}://${safeHost}`;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'diginest-api' });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const businessName = sanitizeText(body.businessName, 160);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const country = sanitizeText(body.country, 80);
    const serviceRequired = sanitizeText(body.serviceRequired, 80);
    const estimatedBudget = sanitizeText(body.estimatedBudget, 60);
    const projectDescription = sanitizeText(body.projectDescription, 3000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please provide a valid business or personal email address.';
    }
    if (country.length < 2) {
      fieldErrors.country = 'Please specify your country or region.';
    }
    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      fieldErrors.serviceRequired = 'Please select a valid service category.';
    }
    if (estimatedBudget.length < 2) {
      fieldErrors.estimatedBudget = 'Please select an estimated project budget.';
    }
    if (projectDescription.length < 20) {
      fieldErrors.projectDescription = 'Please share at least 20 characters describing your goals and timeline.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `DN-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: InquiryRecord = {
      referenceId,
      submittedAt,
      fullName,
      businessName,
      email,
      country,
      serviceRequired,
      estimatedBudget,
      projectDescription,
    };

    try {
      await persistInquiry(record);
      await forwardWebhookIfConfigured(record);
      res.status(201).json({
        success: true,
        referenceId,
        submittedAt,
        summary: {
          fullName,
          businessName,
          serviceRequired,
          country,
        },
      });
    } catch {
      res.status(500).json({
        error: 'We could not record your inquiry right now. Please reach us directly via WhatsApp or email.',
      });
    }
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const routes = ['/', '/services', '/portfolio', '/about', '/testimonials', '/contact'];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route, index) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>${route === '/' || route === '/portfolio' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${index === 0 ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DigiNest server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
