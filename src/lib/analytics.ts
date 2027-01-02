export const COUNTING_HOSTNAME = 'london.js.org';
export const GOATCOUNTER_CODE = 'londonjs';
export const COUNT_SCRIPT_PATH = '/js/count.js';

export function startCounting(doc: Document, hostname: string, code: string): void {
  if (hostname !== COUNTING_HOSTNAME) return;
  if (doc.querySelector('script[data-goatcounter]')) return;

  const script = doc.createElement('script');
  script.async = true;
  script.src = COUNT_SCRIPT_PATH;
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  doc.head.appendChild(script);
}

startCounting(document, location.hostname, GOATCOUNTER_CODE);
