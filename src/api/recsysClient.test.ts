import { describe, expect, it, vi } from 'vitest';
import { createRecSysClient } from './recsysClient';

describe('createRecSysClient', () => {
  it('sends X-API-Key and Idempotency-Key headers when creating an order', async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          order: {
            order_id: 'ord_1',
            user_id: 'u_1',
            restaurant_id: 'r_1',
            order_value: 45,
            created_at: '2026-01-01T12:00:00Z',
          },
          updated_user: {
            user_id: 'u_1',
            avg_ticket: 45,
            preferred_cuisine: 'produce',
          },
          idempotent_replay: false,
        }),
        { status: 201 },
      ),
    );

    const client = createRecSysClient({
      baseUrl: 'http://localhost:8000/',
      apiKey: 'secret-key',
      fetchImpl: mockFetch,
    });

    const result = await client.createOrder(
      { user_id: 'u_1', restaurant_id: 'r_1', order_value: 45 },
      'idem-123',
    );

    expect(result.order.order_id).toBe('ord_1');
    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:8000/orders',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'X-API-Key': 'secret-key',
          'Idempotency-Key': 'idem-123',
        }),
      }),
    );
  });

  it('throws a typed ApiError when the backend returns a non-2xx response', async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        new Response(JSON.stringify({ detail: 'Invalid API key' }), { status: 401 }),
      );

    const client = createRecSysClient({
      baseUrl: 'http://localhost:8000',
      apiKey: 'bad-key',
      fetchImpl: mockFetch,
    });

    await expect(client.evictUserCache('u_1')).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
      detail: 'Invalid API key',
    });
  });
});
