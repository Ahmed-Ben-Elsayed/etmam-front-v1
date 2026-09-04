import createMiddleware from 'next-intl/middleware';
import {type NextRequest} from 'next/server';
import {NextResponse} from 'next/server';
import {routing} from './i18n/routing';

const intlMiddleware = createMiddleware(routing);
const supportedLocales = new Set(routing.locales);

type RedirectRule = {
  targetUrl: string;
  statusCode: 301 | 302;
};

const getApiBaseUrl = () => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.API_BASE_URL ||
    'http://localhost:8000/api';

  return baseUrl.replace(/\/+$/, '');
};

const getLocaleFromPathname = (pathname: string) => {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return supportedLocales.has(firstSegment) ? firstSegment : null;
};

const isExternalUrl = (value: string) => /^https?:\/\//i.test(value);

const getRedirectRule = async (pathname: string) => {
  try {
    const apiUrl = `${getApiBaseUrl()}/redirects/resolve?path=${encodeURIComponent(pathname)}`;
    const response = await fetch(apiUrl, {
      cache: 'no-store'
    });

    if (!response.ok) {
      return null;
    }

    const payload = await response.json();
    return payload?.data as RedirectRule | null;
  } catch {
    return null;
  }
};

const buildRedirectUrl = (request: NextRequest, targetUrl: string) => {
  if (isExternalUrl(targetUrl)) {
    return targetUrl;
  }

  const url = request.nextUrl.clone();
  const currentLocale = getLocaleFromPathname(request.nextUrl.pathname);
  const targetPathname = targetUrl.startsWith('/') ? targetUrl : `/${targetUrl}`;
  const [pathAndSearch, rawHash = ''] = targetPathname.split('#');
  const [rawPathname, rawSearch = ''] = pathAndSearch.split('?');
  const targetLocale = getLocaleFromPathname(rawPathname);

  url.pathname =
    currentLocale && !targetLocale
      ? `/${currentLocale}${rawPathname === '/' ? '' : rawPathname}`
      : rawPathname;

  if (!targetUrl.includes('?')) {
    url.search = request.nextUrl.search;
  } else {
    url.search = rawSearch ? `?${rawSearch}` : '';
  }
  url.hash = rawHash ? `#${rawHash}` : '';

  return url;
};

export default async function proxy(request: NextRequest) {
  const redirectRule = await getRedirectRule(request.nextUrl.pathname);

  if (redirectRule?.targetUrl) {
    const redirectUrl = buildRedirectUrl(request, redirectRule.targetUrl);

    if (String(redirectUrl) !== String(request.nextUrl)) {
      return NextResponse.redirect(redirectUrl, redirectRule.statusCode);
    }
  }

  return intlMiddleware(request);
}
 
export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
};
