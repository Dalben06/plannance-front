import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';

const { mockPush, mockSetSession, mockAuthenticateWithGoogle } = vi.hoisted(() => ({
  mockPush: vi.fn(() => Promise.resolve()),
  mockSetSession: vi.fn(),
  mockAuthenticateWithGoogle: vi.fn(),
}));

vi.mock('vue-router', () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({ setSession: mockSetSession }),
}));

vi.mock('@/api/auth', () => ({
  authenticateWithGoogle: mockAuthenticateWithGoogle,
}));

import GoogleAuth from '@/components/auth/GoogleAuth.vue';

function flushPromises() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

describe('GoogleAuth.vue', () => {
  let lastGoogleCallback: ((response: GoogleCredentialResponse) => void) | undefined;
  const mockInitialize = vi.fn((config: GoogleIdConfiguration) => {
    lastGoogleCallback = config.callback;
  });
  const mockRenderButton = vi.fn();

  beforeEach(() => {
    mockPush.mockClear();
    mockSetSession.mockClear();
    mockAuthenticateWithGoogle.mockClear();
    mockInitialize.mockClear();
    mockRenderButton.mockClear();
    lastGoogleCallback = undefined;

    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'google-client-id');
    vi.stubEnv('VITE_GOOGLE_API_KEY', '');

    window.google = {
      accounts: {
        id: {
          initialize: mockInitialize,
          renderButton: mockRenderButton,
        },
      },
    };
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    delete window.google;
  });

  it('renders the Google button when Google Identity Services is available', async () => {
    mount(GoogleAuth);

    await flushPromises();

    expect(mockInitialize).toHaveBeenCalledWith(
      expect.objectContaining({
        client_id: 'google-client-id',
      }),
    );
    expect(mockRenderButton).toHaveBeenCalledTimes(1);
  });

  it('authenticates with the backend and redirects to calendar', async () => {
    mockAuthenticateWithGoogle.mockResolvedValue({
      accessToken: 'app-token',
      expiresIn: 3600,
      tokenType: 'Bearer',
      user: {
        id: 'user-1',
        email: 'test@example.com',
        name: 'Test User',
        picture: null,
        emailVerified: true,
      },
    });

    mount(GoogleAuth);

    await flushPromises();
    expect(lastGoogleCallback).toBeDefined();

    await lastGoogleCallback?.({ credential: 'google-id-token' });

    expect(mockAuthenticateWithGoogle).toHaveBeenCalledWith('google-id-token');
    expect(mockSetSession).toHaveBeenCalledWith(
      expect.objectContaining({
        accessToken: 'app-token',
      }),
    );
    expect(mockPush).toHaveBeenCalledWith({ path: '/calendar' });
  });

  it('shows a configuration error when the client id is missing', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', '');
    vi.stubEnv('VITE_GOOGLE_API_KEY', '');

    const wrapper = mount(GoogleAuth);

    await flushPromises();

    expect(wrapper.text()).toContain('Set VITE_GOOGLE_CLIENT_ID to enable Google sign-in.');
    expect(mockInitialize).not.toHaveBeenCalled();
  });
});
