const fs = require('fs');
const os = require('os');
const path = require('path');
const gate = require('./gate.js');

const OWNER = 'RTurek';
const REPO = 'slick-ui';
const HEAD = { ref: `${gate.BRANCH_PREFIX}checkbox-1a2b`, repo: { full_name: `${OWNER}/${REPO}` } };

const open = { number: 12, state: 'open', merged_at: null, head: HEAD };
const merged = { number: 12, state: 'closed', merged_at: '2026-01-02T00:00:00Z', head: HEAD };
const closed = { ...merged, merged_at: null };

const approved = { state: 'APPROVED', user: { login: OWNER } };
const commented = { ...approved, state: 'COMMENTED' };
const changesRequested = { ...approved, state: 'CHANGES_REQUESTED' };
const dismissed = { ...approved, state: 'DISMISSED' };
const approvedBySomeoneElse = { ...approved, user: { login: 'someone-else' } };

const runGate = async ({
  pulls = [], reviews = [], override = false, list = 'Checkbox\nRadio', built = []
} = {}) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-'));
  fs.mkdirSync(path.join(root, '.github/daily-slick-component'), { recursive: true });
  fs.writeFileSync(path.join(root, '.github/daily-slick-component/components.txt'), list);
  built.forEach((name) => fs.mkdirSync(path.join(root, 'src/components', name), { recursive: true }));

  const result = {};
  const core = {
    setOutput: (name, value) => { result[name] = value; },
    notice: (message) => { result.reason = message; },
    summary: { addRaw: () => ({ write: async () => {} }) }
  };
  const github = {
    rest: { pulls: { list: 'pulls', listReviews: 'reviews' } },
    paginate: async (endpoint) => ({ pulls, reviews }[endpoint])
  };

  await gate({
    github, core, override, root, context: { repo: { owner: OWNER, repo: REPO } }
  });
  return result;
};

test.each([
  ['there is no previous pull request', {}],
  ['the previous one was approved and merged', { pulls: [merged], reviews: [approved] }],
  ['a comment follows the approval', { pulls: [merged], reviews: [approved, commented] }],
  ['approval replaces requested changes', { pulls: [merged], reviews: [changesRequested, approved] }],
  ['only unrelated pull requests are open', { pulls: [{ ...open, head: { ...HEAD, ref: 'dependabot/npm' } }] }],
  ['a fork has a pull request with a similar branch', { pulls: [{ ...open, head: { ...HEAD, repo: { full_name: 'fork/slick-ui' } } }] }],
  ['a fork with an open pull request was deleted', { pulls: [{ ...open, head: { ...HEAD, repo: null } }] }],
  ['it was closed, with the override', { pulls: [closed], override: true }],
  ['it was merged without approval, with the override', { pulls: [merged], override: true }]
])('Gate should run when %s', async (_, setup) => {
  expect(await runGate(setup)).toMatchObject({ ready: 'true', component: 'Checkbox' });
});

test.each([
  ['it is still open', { pulls: [open], reviews: [approved] }, 'approve and merge #12'],
  ['it is still open, even with the override', { pulls: [open], override: true }, 'approve and merge #12'],
  ['an older one is still open', { pulls: [merged, { ...open, number: 11 }], reviews: [approved] }, 'approve and merge #11'],
  ['it was closed without being merged', { pulls: [closed], reviews: [approved] }, 'closed without being merged'],
  ['it was merged without a review', { pulls: [merged] }, 'without an approval'],
  ['it was merged with only a comment', { pulls: [merged], reviews: [commented] }, 'without an approval'],
  ['someone else approved it', { pulls: [merged], reviews: [approvedBySomeoneElse] }, 'without an approval'],
  ['changes were requested after the approval', { pulls: [merged], reviews: [approved, changesRequested] }, 'without an approval'],
  ['the approval was dismissed', { pulls: [merged], reviews: [dismissed] }, 'without an approval'],
  ['only an earlier one was approved', { pulls: [closed, { ...merged, number: 11 }], reviews: [approved] }, 'closed without being merged'],
  ['every component has been built', { built: ['Checkbox', 'Radio'] }, 'has been built']
])('Gate should not run when %s', async (_, setup, reason) => {
  const result = await runGate(setup);
  expect(result.ready).toBe('false');
  expect(result.component).toBeUndefined();
  expect(result.reason).toContain(reason);
});

test('Gate should pick the first component that has not been built', async () => {
  const list = '# Inputs\nCheckbox\r\n\nRadio # next\nSlider\n';
  expect((await runGate({ list, built: ['Checkbox'] })).component).toBe('Radio');
});

test('Gate should pass on the number of the previous pull request', async () => {
  expect((await runGate({ pulls: [merged], reviews: [approved] })).previous).toBe(12);
  expect((await runGate()).previous).toBe('');
});

test.each(['checkbox', 'Text Field', '- Checkbox', '../Checkbox'])('Gate should reject "%s" in the list', async (name) => {
  await expect(runGate({ list: name })).rejects.toThrow(`Not valid: ${name}`);
});

test('Gate should look for the branch prefix that the workflow uses', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '../workflows/daily-slick-component.md'), 'utf8');
  expect(workflow).toContain(`branch-prefix: ${gate.BRANCH_PREFIX}\n`);
});
