import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { parse } from 'yaml';

import { registry } from '../src/generated/registry.ts';
import { legacyTypes, validateLegacy } from '../src/legacy.ts';
import type { Registry } from '../src/schema.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CLI = join(HERE, '..', 'src', 'cli.ts');
const fixture = () => parse(readFileSync(join(HERE, 'legacy.fixture.yaml'), 'utf8'));
const check = (data: unknown) => validateLegacy(data, registry as Registry);

/** The fixture with one change, validated: its errors. */
function errorsOf(change: (list: any) => void): string[] {
  const list = fixture();
  change(list);
  return check(list).errors;
}

test('the fixture is a valid legacy list', () => {
  assert.deepEqual(check(fixture()), { errors: [], warnings: [] });
});

const CASES: [string, (list: any) => void, RegExp][] = [
  ['an entry with neither "as" nor "own"', (l) => (l.events.account_logout = {}), /account_logout: needs "as".* or "own: true"/],
  ['an empty entry', (l) => (l.events.account_logout = null), /account_logout: needs "as".* or "own: true"/],
  ['an entry with both "as" and "own"', (l) => (l.events.account_logout.as = 'feature_used'), /account_logout: has both "as" and "own"/],
  ['an "own" that is not true', (l) => (l.events.account_logout.own = false), /"own" is false, its only value is true/],
  ['an own event with a mapping of properties', (l) => (l.events.export_completed.properties = { success: 'is_done' }), /"properties" only goes with "as"/],
  ['an unknown key on an own event', (l) => (l.events.account_logout.note = 'x'), /account_logout: unknown key "note"/],
  ['an own event under the name of an AREA event', (l) => (l.events.feature_used = { own: true }), /already an AREA event, an own event cannot carry its name/],
  ['a missing adopted_at', (l) => delete l.adopted_at, /adopted_at: undefined/],
  ['an impossible date', (l) => (l.adopted_at = '2026-02-30'), /adopted_at: "2026-02-30"/],
  ['a version that is not one', (l) => (l.area_version = 'latest'), /area_version: "latest"/],
  ['an unknown key', (l) => (l.closed = true), /unknown key "closed"/],
  ['an "as" that is not an AREA event', (l) => (l.events.workout_saved.as = 'workout_completed'), /not an AREA event/],
  ['a legacy name that is an AREA event', (l) => (l.events.feature_used = { as: 'feature_used' }), /already an AREA event/],
  ['two legacy events filling one AREA event', (l) => (l.events.run_saved = { as: 'core_action_completed' }), /already filled by workout_saved/],
  ['a property the AREA event does not have', (l) => (l.events.workout_saved.properties.screen = 'screen_name'), /not a property of core_action_completed/],
  ['a value outside the closed list', (l) => (l.events['App Opened'].properties.source.values.push = 'push'), /outside the closed list of entry_point/],
  ['a mapping that hides an AREA property', (l) => (l.events['App Opened'].properties.entry_point = 'is_first_launch'), /would hide it/],
  ['a property without "as"', (l) => (l.events.onboarding_done.properties = { version: { values: { a: 'b' } } }), /give the AREA property/],
];

for (const [name, change, expected] of CASES) {
  test(`rejects ${name}`, () => {
    const errors = errorsOf(change);
    assert.ok(errors.some((e) => expected.test(e)), `expected ${expected} in ${JSON.stringify(errors)}`);
  });
}

test('an own event is accepted by the types and fills no AREA event', () => {
  const list = fixture();
  const withOwn = legacyTypes(list, registry as Registry);
  assert.match(withOwn, /LegacyEventName = .*'account_logout' \| 'export_completed';/);
  assert.match(withOwn, /FilledEventName = 'core_action_completed' \| 'app_opened' \| 'onboarding_completed';/);
  assert.doesNotMatch(withOwn, /account_logout: '/);
  // Without them, the rest of the module is the same: own events only add their lines.
  delete list.events.account_logout;
  delete list.events.export_completed;
  const without = legacyTypes(list, registry as Registry);
  const added = withOwn.split('\n').filter((line) => !without.split('\n').includes(line));
  assert.equal(added.length, 5, added.join('\n'));
  assert.doesNotMatch(without, /own event/);
});

test('a list of own events only fills nothing', () => {
  const list = { area_version: '0.5.0', adopted_at: '2026-12-01', events: { account_logout: { own: true } } } as const;
  assert.deepEqual(check(list), { errors: [], warnings: [] });
  const source = legacyTypes(list, registry as Registry);
  assert.match(source, /FilledEventName = never;/);
  assert.match(source, /LEGACY_EVENTS = \{\} as const;/);
});

test('without a list, the types are the AREA names', () => {
  const source = legacyTypes(undefined, registry as Registry);
  assert.match(source, /export type LegacyEventName = never;/);
  assert.match(source, /export type FilledEventName = never;/);
  assert.match(source, /from 'area-framework';/);
});

test('the command line validates a list and writes its types', () => {
  const dir = mkdtempSync(join(tmpdir(), 'area-legacy-'));
  mkdirSync(join(dir, '.area'));
  writeFileSync(join(dir, '.area', 'legacy.yaml'), readFileSync(join(HERE, 'legacy.fixture.yaml')));
  const run = (...args: string[]) => execFileSync(process.execPath, [CLI, ...args], { cwd: dir, encoding: 'utf8' });
  assert.match(run('validate', 'legacy'), /\.area\/legacy\.yaml: legacy list OK/);
  run('types', '--out', 'src/area.gen.ts');
  assert.match(readFileSync(join(dir, 'src', 'area.gen.ts'), 'utf8'), /'App Opened': 'app_opened'/);
});

test('the command line refuses an invalid list with status 1', () => {
  const dir = mkdtempSync(join(tmpdir(), 'area-legacy-'));
  writeFileSync(join(dir, 'legacy.yaml'), 'area_version: 0.2.0\nadopted_at: 2026-12-01\nevents:\n  saved: { as: nothing_done }\n');
  assert.throws(
    () => execFileSync(process.execPath, [CLI, 'validate', 'legacy', 'legacy.yaml'], { cwd: dir, encoding: 'utf8' }),
    (e: { status: number; stdout: string }) => e.status === 1 && /not an AREA event/.test(e.stdout),
  );
});

test('without .area/legacy.yaml, types writes the AREA names only', () => {
  const dir = mkdtempSync(join(tmpdir(), 'area-legacy-'));
  const out = execFileSync(process.execPath, [CLI, 'types'], { cwd: dir, encoding: 'utf8' });
  assert.match(out, /no legacy list/);
});

/** Every Markdown file of the repo, outside dependencies and build output. */
function markdownFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name.startsWith('.') || ['node_modules', 'out', 'dist'].includes(entry.name) ? [] : markdownFiles(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

test('every example of a legacy list in the docs is valid', () => {
  const root = join(HERE, '..', '..');
  const examples = markdownFiles(root).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/```yaml\n([\s\S]*?)```/g)]
      .map((m) => m[1])
      .filter((block) => /^adopted_at:/m.test(block))
      .map((block) => ({ file: file.slice(root.length + 1), block })),
  );
  // spec/mvt.md, spec/fr/mvt.md and package/README.md at least.
  assert.ok(examples.length >= 3, `found ${examples.length} example(s)`);
  for (const { file, block } of examples) {
    assert.deepEqual(check(parse(block)).errors, [], file);
  }
});
