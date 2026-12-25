import type { APIRequestContext, APIResponse } from '@playwright/test';

export type Subscriber = { phone: string; pin: string };

/** Talks to the carrier API and remembers the session and the last response. */
export class ApiClient {
  private token?: string;
  private last?: APIResponse;

  constructor(private readonly request: APIRequestContext) {}

  get response() {
    if (!this.last) throw new Error('No request has been sent yet');
    return this.last;
  }

  async createSubscriber(balance: number): Promise<Subscriber> {
    return (await this.request.post('/test/subscribers', { data: { balance } })).json();
  }

  async expireSessions({ phone }: Subscriber) {
    await this.request.post('/test/expire-sessions', { data: { phone } });
  }

  async signIn(phone: string, pin: string) {
    this.last = await this.request.post('/api/login', { data: { phone, pin } });
    if (this.last.ok()) this.token = (await this.last.json()).token;
  }

  async topUp(amount: number) {
    this.last = await this.request.post('/api/top-ups', { data: { amount }, headers: this.headers() });
  }

  async buy(packageId: string, idempotencyKey?: string) {
    this.last = await this.request.post('/api/purchases', {
      data: { packageId },
      headers: { ...this.headers(), ...(idempotencyKey && { 'idempotency-key': idempotencyKey }) },
    });
  }

  async askForBalance() {
    this.last = await this.request.get('/api/me', { headers: this.headers() });
  }

  /** Reads the balance without replacing the response a scenario is checking. */
  async balance(): Promise<number> {
    return (await (await this.request.get('/api/me', { headers: this.headers() })).json()).balance;
  }

  private headers(): Record<string, string> {
    return this.token ? { authorization: `Bearer ${this.token}` } : {};
  }
}
