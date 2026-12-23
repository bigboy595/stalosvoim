const requestLink = document.querySelector('[data-request-link]');
const campaign = new URLSearchParams(location.search);
const target = new URL(requestLink.href);

for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
  const value = campaign.get(name);
  if (value && /^[a-z0-9._-]{1,120}$/i.test(value)) {
    target.searchParams.set(name, value);
  }
}

requestLink.href = target.href;
