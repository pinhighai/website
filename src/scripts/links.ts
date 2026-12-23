// Our links start with "/", so they work from every page. If the address has a
// query (/?ref=instagram, /?interest=website), a link like /#contact counts as a
// different page: the browser reloads and wipes the calculator and the form.
// Links to a section of the current page therefore keep the current query, and
// links to other pages keep ?ref so the form still knows where a visitor came from.
const ref = new URLSearchParams(location.search).get('ref');
document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((a) => {
  const url = new URL(a.href);
  if (url.pathname === location.pathname && url.hash) url.search = location.search;
  else if (ref) url.searchParams.set('ref', ref);
  a.href = url.pathname + url.search + url.hash;
});
