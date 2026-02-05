import { APP_DESC, APP_NAME, AUTH_URLS } from '@/data/constants';
import { linkify } from '@repo/utilities/url';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  const manifest = {
    id: linkify(APP_NAME),
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_DESC,
    lang: 'en',
    dir: 'ltr',
    scope: '/app',
    start_url: AUTH_URLS.REDIRECT.DEFAULT,
    display: 'standalone',
    display_override: ['window-controls-overlay', 'standalone'],
    theme_color: '#32b447',
    background_color: '#000000',
    orientation: 'portrait-primary',
    categories: ['productivity'],
    prefer_related_applications: false,
    launch_handler: {
      client_mode: ['navigate-existing', 'auto'],
    },
    screenshots: [
      // {
      //   src: '/images/screenshots/manifest/desktop/home.png',
      //   sizes: '1920x1080',
      //   type: 'image/png',
      //   form_factor: 'wide',
      //   label: 'Home Page',
      // },
      {
        src: '/images/screenshots/manifest/desktop/m-pesa.png',
        sizes: '1920x1080',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Inbox Page',
      },
      {
        src: '/images/screenshots/manifest/mobile/account.jpeg',
        sizes: '540x1110',
        type: 'image/jpeg',
        form_factor: 'narrow',
        label: 'Home Page',
      },
      {
        src: '/images/screenshots/manifest/mobile/paybill-confirm.jpeg',
        sizes: '540x1110',
        type: 'image/jpeg',
        form_factor: 'narrow',
        label: 'Inbox Page',
      },
    ],
    icons: [
      {
        src: '/images/brand/icon/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/brand/icon/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      'Content-Type': 'application/manifest+json',
    },
  });
}
