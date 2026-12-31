import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rateLimit';
import { insertToSupabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limiting by IP
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
    const rateCheck = checkRateLimit(ip, 5, 60 * 1000);

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'You have sent several messages in a short time. Please wait a minute and try again.' },
        { status: 429 }
      );
    }

    // 2. Parse request body
    const body = await req.json();
    const { name, email, phone, need, service, details, message, budget, website } = body;

    // 3. Honeypot trap: if filled by a bot, fake success without storing
    if (website && website.trim() !== '') {
      console.warn(`[Honeypot Triggered] Contact bot submission discarded from ${ip}`);
      return NextResponse.json({ success: true, message: 'Inquiry received' });
    }

    const messageContent = message || details;

    // 4. Validate required fields
    if (!name || !email || !messageContent) {
      return NextResponse.json(
        { error: 'Missing required fields: Name, Email, and Message are mandatory.' },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address provided.' },
        { status: 400 }
      );
    }

    // 5. Store in Supabase or fallback log
    // The contacts table has no phone column, so the number travels with the message.
    const phoneLine = phone?.trim() ? `\n\nPhone / WhatsApp: ${phone.trim()}` : '';
    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      service: need?.trim() || service?.trim() || 'Web Development',
      details: messageContent.trim() + phoneLine,
      budget: budget?.trim() || null,
      status: 'pending',
    };

    const result = await insertToSupabase('contacts', payload);

    if (!result.success && !result.mocked) {
      return NextResponse.json(
        { error: 'Failed to record your inquiry. Please try again or email contact@orenty.in.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully. We will get back to you within 24 hours.',
    });
  } catch (error: unknown) {
    console.error('API Contact Error:', error);
    return NextResponse.json(
      { error: 'An unexpected server error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
