const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const EMAIL_PLATFORMS = new Set(['marketo', 'customerio']);

export function emailAttribution(searchParams) {
  const source = searchParams.get('utm_source');
  const medium = searchParams.get('utm_medium');
  const campaign = searchParams.get('utm_campaign');
  if (!EMAIL_PLATFORMS.has(source) || medium !== 'email' || !/^[a-z0-9][a-z0-9_]{0,79}$/.test(campaign ?? '')) {
    return null;
  }
  return { source, medium, campaign };
}

export function studioCtaUrl(destination, attribution) {
  if (!attribution || !destination?.startsWith('https://studio.ouster.com/')) return destination;
  const url = new URL(destination);

  for (const key of UTM_KEYS) url.searchParams.delete(key);
  url.searchParams.set('utm_source', attribution.source);
  url.searchParams.set('utm_medium', attribution.medium);
  url.searchParams.set('utm_campaign', attribution.campaign);
  url.searchParams.set('utm_content', 'viewer_cta');
  return url.toString();
}

export function removeAttributionFromShare(url) {
  for (const key of UTM_KEYS) url.searchParams.delete(key);
}
