import { ValidationError } from './errors.js';

/**
 * Validates a GitHub username input.
 * Trims whitespace, validates presence, length, and format.
 * Throws ValidationError on failure.
 */
export function validateUsername(username: any): string {
  if (typeof username !== 'string') {
    throw new ValidationError('Username must be a string');
  }

  const trimmed = username.trim();

  if (!trimmed) {
    throw new ValidationError('Username cannot be empty');
  }

  if (trimmed.length > 39) {
    throw new ValidationError('Username too long');
  }

  // GitHub usernames are alphanumeric and can contain hyphens, but cannot start/end with a hyphen
  const githubUsernameRegex = /^[a-z\d](?:[a-z\d]|-){0,38}$/i;
  if (!githubUsernameRegex.test(trimmed)) {
    throw new ValidationError('Invalid GitHub username format');
  }

  return trimmed;
}
