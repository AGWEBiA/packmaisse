/** Appends the page's query string (UTMs, src, sck, fbclid...) to a checkout URL. */
export const withTrackingParams = (checkoutUrl: string, search: string = window.location.search) => {
  const url = new URL(checkoutUrl);
  new URLSearchParams(search).forEach((value, key) => url.searchParams.append(key, value));
  return url.toString();
};
