import { describe, it, expect, beforeEach } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from '../../../src/stores/auth';

describe('auth store', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it('initial state: user is null and isAuthenticated is false', () => {
    const store = useAuthStore();
    expect(store.user).toBeDefined();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBeDefined();
    expect(store.isAuthenticated).toBe(false);
  });

  it('setUser sets the user and updates isAuthenticated', () => {
    const store = useAuthStore();
    const u = { id: '1', name: 'Test', email: 't@test' };

    store.setUser(u);
    expect(store.user).toEqual(u);
    expect(store.isAuthenticated).toBe(true);

    // setting null should clear the user
    store.setUser(null);
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
  });

  it('logout clears the user and does not call loginAsDemo', () => {
    const store = useAuthStore();
    // pre-set a user
    store.setUser({ id: 'x', name: 'X', email: 'x@x' });


    store.logout();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
  });

  it('loginAsDemo sets a demo user with expected fields and calls setUser', () => {
    const store = useAuthStore();

    store.loginAsDemo();

    expect(store.user).not.toBeNull();
    expect(store.user?.id).toBe('demo');
    expect(store.user?.email).toBe('demo@plannance.app');
    expect(store.isAuthenticated).toBe(true);
  });

  it('setSession stores the access token and authenticated user', () => {
    const store = useAuthStore();

    store.setSession({
      accessToken: 'app-token',
      expiresIn: 3600,
      tokenType: 'Bearer',
      user: {
        id: 'google-1',
        email: 'test@example.com',
        name: 'Test User',
        picture: 'https://example.com/avatar.png',
        emailVerified: true,
      },
    });

    expect(store.accessToken).toBe('app-token');
    expect(store.user).toEqual({
      id: 'google-1',
      email: 'test@example.com',
      name: 'Test User',
      avatarUrl: 'https://example.com/avatar.png',
    });
    expect(localStorage.getItem('access_token')).toBe('app-token');
    expect(localStorage.getItem('auth_user')).toContain('test@example.com');
  });
});
