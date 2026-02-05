import { getUrlPrefix, HOSTNAME_CLIENT_SAFARICOM } from '@repo/constants/paths';

export const APP_NAME = 'MySafaricom';
export const APP_DESC = 'Desc goes here';

export const BASE_URL_CLIENT = `${getUrlPrefix(HOSTNAME_CLIENT_SAFARICOM)}${HOSTNAME_CLIENT_SAFARICOM}`;

export const AUTH_URLS = {
  SIGN_IN: `${BASE_URL_CLIENT}/auth/sign-in`,
  SIGN_UP: `${BASE_URL_CLIENT}/auth/sign-up`,
  CHECK_EMAIL: `${BASE_URL_CLIENT}/auth/check-email`,
  ERROR: `${BASE_URL_CLIENT}/auth/error`,
  SIGN_OUT: `${BASE_URL_CLIENT}/auth/sign-out`,
  REDIRECT: { DEFAULT: '/app' },
};

export const APP_SHELL = {
  HEADER: 60,
  FOOTER: 64,
};
