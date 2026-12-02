import test from 'node:test';
import assert from 'node:assert/strict';
import { todayISO, upcomingSessions, topicsInUse, sessionLinks, validateTeaching, workshopNeighbors, pastLine, pastSummary } from '../src/views/Workshops/teaching.js';
import * as data from '../src/views/Workshops/teaching-data.js';

test('upcomingSessions keeps today and later, sorted', () => {
  const s = [{ slug: 'b', date: '2027-02-01' }, { slug: 'old', date: '2027-01-09' }, { slug: 'a', date: '2027-01-10' }];
  assert.deepEqual(upcomingSessions(s, '2027-01-10').map(x => x.slug), ['a', 'b']);
});
test('topicsInUse drops topics with no workshops', () => {
  const t = [{ id: 'td' }, { id: 'cv' }, { id: 'ai' }];
  assert.deepEqual(topicsInUse(t, [{ topic: 'ai' }, { topic: 'td' }]).map(x => x.id), ['td', 'ai']);
});
test('sessionLinks formats entries and skips past sessions', () => {
  const w = [{ slug: 'td101', title: 'TouchDesigner 101' }];
  const s = [
    { slug: 's1', workshop: 'td101', date: '2027-01-17', online: true, venue: '', register: 'https://buy.stripe.com/x' },
    { slug: 's2', workshop: 'td101', date: '2027-03-05', online: false, venue: 'InterAccess', register: 'https://lu.ma/y' },
    { slug: 's0', workshop: 'td101', date: '2026-01-01', online: true, venue: '', register: 'https://z' }
  ];
  assert.deepEqual(sessionLinks(s, w, '2027-01-01'), [
    { id: 's1', title: 'TOUCHDESIGNER 101', url: 'https://buy.stripe.com/x', icon: 'WKSP', description: 'JAN 17 · ONLINE' },
    { id: 's2', title: 'TOUCHDESIGNER 101', url: 'https://lu.ma/y', icon: 'WKSP', description: 'MAR 5 · INTERACCESS' }
  ]);
  assert.deepEqual(sessionLinks([], w, '2027-01-01'), []);
});
test('validateTeaching flags bad references', () => {
  const bad = {
    topics: [{ id: 'td' }],
    workshops: [{ slug: 'a', topic: 'zz', level: 4 }, { slug: 'a', topic: 'td', level: 1 }],
    sessions: [{ slug: 's', workshop: 'nope', date: '2027-1-5', register: 'http://x' }]
  };
  const msgs = validateTeaching(bad).join('\n');
  for (const m of ['duplicate workshop slug a', 'unknown topic zz', 'level 4', 'session s: unknown workshop nope', 'session s: bad date', 'session s: register must be https']) assert.match(msgs, new RegExp(m));
});
test('real teaching data validates', () => {
  assert.deepEqual(validateTeaching(data), []);
  assert.equal(data.track, undefined);
  assert.equal(data.workshops.length, 6);
  assert.ok(!data.workshops.some(w => /fermentation|synthetic worlds|reactive space/i.test(w.title)));
});
test('todayISO uses local date', () => {
  assert.equal(todayISO(new Date(2027, 0, 5, 23, 30)), '2027-01-05');
});
test('validateTeaching requires a venue for in-person sessions and a slug', () => {
  const base = { topics: [{ id: 'td' }], workshops: [{ slug: 'a', topic: 'td', level: 1 }] };
  const msgs = validateTeaching({ ...base, sessions: [{ slug: 's', workshop: 'a', date: '2027-01-05', register: 'https://x' }, { workshop: 'a', date: '2027-01-05', online: true, register: 'https://x' }] }).join('\n');
  assert.match(msgs, /session s: needs a venue or online: true/);
  assert.match(msgs, /session without a slug/);
});
test('sessionLinks tolerates a missing venue', () => {
  const w = [{ slug: 'a', title: 'A' }];
  assert.equal(sessionLinks([{ slug: 's', workshop: 'a', date: '2027-01-05', register: 'https://x' }], w, '2027-01-01')[0].description, 'JAN 5');
});
test('workshopNeighbors wraps around the catalogue', () => {
  const w = [{ slug: 'a' }, { slug: 'b' }, { slug: 'c' }];
  assert.deepEqual(workshopNeighbors(w, 'a').map(x => x.slug), ['c', 'b']);
  assert.deepEqual(workshopNeighbors(w, 'c').map(x => x.slug), ['b', 'a']);
  assert.deepEqual(workshopNeighbors(w, 'zz'), [null, null]);
});
test('validateTeaching checks detail fields', () => {
  const msgs = validateTeaching({ topics: [{ id: 'td' }], sessions: [], workshops: [
    { slug: 'speaking', topic: 'td', level: 1 },
    { slug: 'b', topic: 'td', level: 1, outcomes: 'not a list', images: [{ caption: 'x' }], formats: [{ length: '3 h' }] }
  ] }).join('\n');
  for (const m of ['workshop slug speaking is reserved', 'workshop b: outcomes must be a list', 'workshop b: image 1 needs a photo', 'workshop b: format 1 needs a label']) assert.match(msgs, new RegExp(m));
});
test('every real workshop has detail content to show', () => {
  for (const w of data.workshops) {
    assert.ok(Array.isArray(w.description) && w.description.length, w.slug + ' description');
    assert.ok(Array.isArray(w.outcomes) && w.outcomes.length, w.slug + ' outcomes');
  }
});
test('filled workshops carry no placeholder text outside images', () => {
  for (const slug of ['td101', 'sensor-to-screen', 'digital-bridges', 'we-have-ai-at-home', 'views-from-the-machine', 'internet-canvas']) {
    const w = data.workshops.find((x) => x.slug === slug);
    const { images, ...rest } = w;
    assert.doesNotMatch(JSON.stringify(rest), /placeholder/i, slug);
  }
});
test('workshop data has no placeholder images', () => {
  for (const w of data.workshops) {
    for (const img of w.images || []) assert.ok(img.photo && !img.placeholder, `${w.slug}: ${JSON.stringify(img)}`);
  }
});
test('validateTeaching rejects placeholder images', () => {
  const msgs = validateTeaching({ topics: [{ id: 'td' }], sessions: [], workshops: [
    { slug: 'a', topic: 'td', level: 1, images: [{ placeholder: true, caption: 'x' }] },
  ] });
  assert.deepEqual(msgs, ['workshop a: image 1 needs a photo']);
});
test('validateTeaching requires credit to be a string', () => {
  const msgs = validateTeaching({ topics: [{ id: 'td' }], sessions: [], workshops: [{ slug: 'a', topic: 'td', level: 1, credit: ['x'] }] }).join('\n');
  assert.match(msgs, /workshop a: credit must be text/);
});

test('workshop images may point at a photo key', () => {
  const msgs = validateTeaching({ topics: [{ id: 'td' }], sessions: [], workshops: [
    { slug: 'a', topic: 'td', level: 1, images: [{ photo: 'a-01', alt: 'x' }, { photo: '' }] },
  ] });
  assert.deepEqual(msgs, ['workshop a: image 2 needs a photo']);
});

test('workshops with photos have no placeholder images left', () => {
  for (const slug of ['views-from-the-machine', 'internet-canvas']) {
    const w = data.workshops.find((x) => x.slug === slug);
    assert.ok(w.images.length >= 4, slug);
    for (const img of w.images) {
      assert.ok(img.photo && !img.placeholder, `${slug}: ${JSON.stringify(img)}`);
      assert.ok(img.alt, `${slug}: ${img.photo} needs alt text`);
    }
  }
});

test('pastLine reads when, where, note and who it was run with', () => {
  assert.equal(pastLine({ when: 'July 2026', where: 'New Stadium, Toronto', with: 'soft_launch' }), 'July 2026 · New Stadium, Toronto · with soft_launch');
  assert.equal(pastLine({ when: 'April 2026', where: 'InterAccess, Toronto', with: 'soft_launch', note: 'as Reactive Space' }), 'April 2026 · InterAccess, Toronto (as Reactive Space) · with soft_launch');
  assert.equal(pastLine({ when: '2026', where: 'Online' }), '2026 · Online');
});
test('pastSummary counts runs and names the latest', () => {
  assert.equal(pastSummary([]), '');
  assert.equal(pastSummary([{ when: 'March 2026', where: 'InterAccess, Toronto', with: 'soft_launch' }]), 'Run once · March 2026, with soft_launch');
  assert.equal(pastSummary([{ when: '2026', where: 'Toronto', with: 'UKAI Projects' }, { when: '2025', where: 'X' }, { when: '2025', where: 'Y' }]), 'Run 3 times · latest 2026, with UKAI Projects');
  assert.equal(pastSummary([{ when: '2026', where: 'Online' }]), 'Run once · 2026');
});
test('validateTeaching checks past sessions', () => {
  const msgs = validateTeaching({ topics: [{ id: 'td' }], sessions: [], workshops: [
    { slug: 'a', topic: 'td', level: 1, pastSessions: 'x' },
    { slug: 'b', topic: 'td', level: 1, pastSessions: [{ when: '2026' }] },
    { slug: 'c', topic: 'td', level: 1, ranAt: 'old' },
  ] }).join('\n');
  assert.match(msgs, /workshop a: pastSessions must be a list/);
  assert.match(msgs, /workshop b: past session 1 needs when and where/);
  assert.match(msgs, /workshop c: ranAt is replaced by pastSessions/);
});
test('every real workshop lists where it has run', () => {
  for (const w of data.workshops) assert.ok(Array.isArray(w.pastSessions) && w.pastSessions.length, w.slug);
});
test('talk photos each have a key and alt text', () => {
  for (const p of data.talks.photos || []) assert.ok(p.photo && p.alt, JSON.stringify(p));
});
