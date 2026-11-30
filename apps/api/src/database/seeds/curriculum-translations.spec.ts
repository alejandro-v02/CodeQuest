import { readFileSync } from 'fs';
import { resolve } from 'path';
import { curriculum } from './curriculum.data';

// Course titles, descriptions and module titles are seeded in Spanish and
// overridden in the app by its i18n dictionaries. This keeps the two in step:
// a new module without a translation, or a course still announcing "coming
// later", fails here.
const MOBILE_SRC = resolve(__dirname, '../../../../mobile/src');

const read = (path: string) => readFileSync(resolve(MOBILE_SRC, path), 'utf8');

const dictionaries = {
  es: JSON.parse(read('assets/i18n/es.json')) as Record<string, string>,
  en: JSON.parse(read('assets/i18n/en.json')) as Record<string, string>,
};

// The module title -> i18n key table lives in the home page.
function moduleTitleKeys(): Map<string, string> {
  const source = read('app/features/home/home.page.ts');
  const start = source.indexOf('const MODULE_TITLE_KEYS');
  const block = source.slice(start, source.indexOf('};', start));
  const entries = new Map<string, string>();
  for (const match of block.matchAll(
    /(?:'([^']+)'|([\p{L}]+)):\s*'(course\.[\w.]+)'/gu,
  )) {
    entries.set(match[1] ?? match[2], match[3]);
  }
  return entries;
}

describe('curriculum translations in the app', () => {
  it('translates every module title into both languages', () => {
    const keys = moduleTitleKeys();
    const missing: string[] = [];
    for (const language of curriculum) {
      for (const module_ of language.modules) {
        const key = keys.get(module_.title);
        if (!key || !dictionaries.es[key] || !dictionaries.en[key]) {
          missing.push(`${language.slug} / ${module_.title}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('gives every course a title and a description that are not placeholders', () => {
    const problems: string[] = [];
    for (const language of curriculum) {
      for (const [locale, dictionary] of Object.entries(dictionaries)) {
        const title = dictionary[`course.${language.slug}.title`];
        const description = dictionary[`course.${language.slug}.description`];
        if (!title || !description) {
          problems.push(`${locale} / ${language.slug}: missing text`);
        } else if (/fase posterior|later phase/i.test(description)) {
          problems.push(`${locale} / ${language.slug}: still "coming later"`);
        }
      }
    }
    expect(problems).toEqual([]);
  });
});
