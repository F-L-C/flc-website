import { afterEach, describe, expect, it, vi } from 'vitest'

describe('admin API login', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('does not send Basic Auth before login succeeds', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', 'http://localhost:8080')
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          token: 'server-token',
          user: {
            id: '1',
            email: 'admin@example.test',
            role: 'admin',
            createdAt: '2026-01-01T00:00:00Z',
          },
        }),
        { headers: { 'Content-Type': 'application/json' } },
      ),
    )
    vi.stubGlobal('fetch', fetchMock)

    const { api, setToken } = await import('./api')
    setToken('stale-token')

    const response = await api.login('admin@example.test', 'password')
    const init = fetchMock.mock.calls[0]?.[1]

    expect(new Headers(init?.headers).get('Authorization')).toBeNull()
    expect(JSON.parse(String(init?.body))).toEqual({
      email: 'admin@example.test',
      password: 'password',
    })
    expect(response.token).toBe('server-token')
  })
})
