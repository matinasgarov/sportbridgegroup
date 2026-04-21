import { describe, it, expect, vi, beforeEach } from 'vitest';

// Hold a reference to the mock send function so we can override it per-test
const mockSend = vi.fn().mockResolvedValue({ data: { id: 'test-id' }, error: null });

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: { send: mockSend },
  })),
}));

vi.mock('next/server', () => ({
  NextResponse: {
    json: (data: unknown, init?: ResponseInit) =>
      new Response(JSON.stringify(data), {
        ...init,
        headers: { 'content-type': 'application/json' },
      }),
  },
}));

vi.stubEnv('RESEND_API_KEY', 'test-key');
vi.stubEnv('CONTACT_EMAIL', 'test@example.com');

const { POST } = await import('./route');

beforeEach(() => {
  vi.clearAllMocks();
  mockSend.mockResolvedValue({ data: { id: 'test-id' }, error: null });
});

function makeRequest(body: object) {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/contact', () => {
  it('returns 400 when name is missing', async () => {
    const res = await POST(makeRequest({ email: 'a@b.com', message: 'Hello' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/name/i);
  });

  it('returns 400 when email is missing', async () => {
    const res = await POST(makeRequest({ name: 'Test', message: 'Hello' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/email/i);
  });

  it('returns 400 when message is missing', async () => {
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/message/i);
  });

  it('returns 200 with success when all required fields present', async () => {
    const res = await POST(makeRequest({ name: 'Test User', email: 'user@example.com', message: 'Hello there' }));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  it('org field is optional — 200 when omitted', async () => {
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com', message: 'Hi', org: 'ACME FC' }));
    expect(res.status).toBe(200);
  });

  it('returns 500 when Resend send fails', async () => {
    mockSend.mockResolvedValueOnce({ data: null, error: { message: 'Resend API error' } });
    const res = await POST(makeRequest({ name: 'Test', email: 'a@b.com', message: 'Hi' }));
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error).toMatch(/failed/i);
  });

  it('returns 400 for malformed (non-JSON) body', async () => {
    const badReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'not json {{{',
    });
    const res = await POST(badReq);
    expect(res.status).toBe(400);
  });
});
