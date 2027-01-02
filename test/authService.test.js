import assert from 'node:assert/strict';
import test from 'node:test';
import authService from '../src/services/authService.js';

test('registration rejects malformed email before database access', async () => {
  await assert.rejects(
    authService.register({ name: 'Test', email: 'not-an-email', password: 'secret1' }),
    (error) => error.statusCode === 400
  );
});

test('registration rejects short passwords before database access', async () => {
  await assert.rejects(
    authService.register({ name: 'Test', email: 'test@example.com', password: '12345' }),
    (error) => error.statusCode === 400
  );
});

test('login rejects malformed email before database access', async () => {
  await assert.rejects(
    authService.login({ email: 'not-an-email', password: 'secret1' }),
    (error) => error.statusCode === 400
  );
});

test('login rejects non-string passwords before database access', async () => {
  await assert.rejects(
    authService.login({ email: 'test@example.com', password: 123456 }),
    (error) => error.statusCode === 400
  );
});
