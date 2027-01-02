import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { GOATCOUNTER_CODE, startCounting } from './analytics';

const COUNT_JS_SHA256 = '030ad75a7c80a04107a9b91f79e4b1572da0a583a80a9b67e111b310da11cbe9';

const scripts = () => document.head.querySelectorAll('script');

describe('count.js', () => {
  it("is GoatCounter's v2.7.0 file, unchanged", () => {
    const file = readFileSync(path.resolve('public/js/count.js'));
    expect(createHash('sha256').update(file).digest('hex')).toBe(COUNT_JS_SHA256);
  });
});

describe('startCounting', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it.each(['localhost', 'preview-12.example.com', 'www.london.js.org'])(
    'injects nothing on %s',
    (hostname) => {
      startCounting(document, hostname, GOATCOUNTER_CODE);
      expect(scripts()).toHaveLength(0);
    }
  );

  it('injects one script with the exact endpoint on london.js.org', () => {
    startCounting(document, 'london.js.org', GOATCOUNTER_CODE);
    const injected = scripts();
    expect(injected).toHaveLength(1);
    expect(injected[0].async).toBe(true);
    expect(injected[0].getAttribute('src')).toBe('/js/count.js');
    expect(injected[0].getAttribute('data-goatcounter')).toBe(
      'https://londonjs.goatcounter.com/count'
    );
  });

  it('injects no second script on a second call', () => {
    startCounting(document, 'london.js.org', GOATCOUNTER_CODE);
    startCounting(document, 'london.js.org', GOATCOUNTER_CODE);
    expect(scripts()).toHaveLength(1);
  });
});
