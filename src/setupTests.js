import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';

window.scrollTo = jest.fn();

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});
