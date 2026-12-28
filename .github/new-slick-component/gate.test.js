const fs = require('fs');
const os = require('os');
const path = require('path');
const gate = require('./gate.js');

const OWNER = 'RTurek';
const REPO = 'slick-ui';
const HEAD = { ref: `${gate.BRANCH_PREFIX}Checkbox-1a2b`, repo: { full_name: `${OWNER}/${REPO}` } };

const open = {
  number: 12, state: 'open', head: HEAD, created_at: '2026-12-27T17:11:30Z'
};
const closed = { ...open, state: 'closed' };

const runGate = async ({
  pulls = [], requested, list = 'Checkbox\nRadio', built = [], eventName = 'schedule', now = '2026-12-28T10:19:00Z'
} = {}) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-'));
  fs.mkdirSync(path.join(root, '.github/new-slick-component'), { recursive: true });
  fs.writeFileSync(path.join(root, '.github/new-slick-component/components.txt'), list);
  built.forEach((name) => fs.mkdirSync(path.join(root, 'src/components', name), { recursive: true }));

  const result = {};
  const core = {
    setOutput: (name, value) => { result[name] = value; },
    notice: (message) => { result.reason = message; },
    summary: { addRaw: () => ({ write: async () => {} }) }
  };
  const github = {
    rest: { pulls: { list: 'pulls' } },
    paginate: async (_, { state }) => pulls.filter((pull) => state === 'all' || pull.state === state)
  };

  await gate({
    github, core, requested, root, now: new Date(now), context: { eventName, repo: { owner: OWNER, repo: REPO } }
  });
  return result;
};

test.each([
  ['nothing has been built', {}, 'Checkbox'],
  ['the first one has been built', { built: ['Checkbox'] }, 'Radio'],
  ['the first one is waiting in an open pull request', { pulls: [open] }, 'Radio'],
  ['the pull request of the first one was closed', { pulls: [closed] }, 'Radio'],
  ['the list has comments, blank lines and Windows line endings', { list: '# Inputs\nCheckbox\r\n\nRadio # next\n', built: ['Checkbox'] }, 'Radio'],
  ['a pull request adds one with a longer name', { pulls: [open], list: 'Check\nCheckbox' }, 'Check'],
  ['only unrelated pull requests are open', { pulls: [{ ...open, head: { ...HEAD, ref: 'dependabot/npm' } }] }, 'Checkbox'],
  ['a fork has a pull request with a similar branch', { pulls: [{ ...open, head: { ...HEAD, repo: { full_name: 'fork/slick-ui' } } }] }, 'Checkbox'],
  ['a fork with an open pull request was deleted', { pulls: [{ ...open, head: { ...HEAD, repo: null } }] }, 'Checkbox'],
  ['another one is requested', { requested: 'Slider' }, 'Slider'],
  ['one is requested again after its pull request was closed', { pulls: [closed], requested: 'Checkbox' }, 'Checkbox'],
  ['the last pull request was opened yesterday', { pulls: [open], now: '2026-12-28T00:00:00Z' }, 'Radio'],
  ['it is started by hand on a day that already has a pull request', { pulls: [open], now: '2026-12-27T22:19:00Z', eventName: 'workflow_dispatch' }, 'Radio']
])('Gate should pick the next component when %s', async (_, setup, component) => {
  expect(await runGate(setup)).toMatchObject({ ready: 'true', component });
});

test.each([
  ['every component has been built or has a pull request', { pulls: [open], built: ['Radio'] }, 'Add more to carry on'],
  ['the requested one has been built', { requested: 'Checkbox', built: ['Checkbox'] }, 'Checkbox is already in'],
  ['the requested one is waiting in an open pull request', { requested: 'Checkbox', pulls: [open] }, 'Checkbox is already in'],
  ['a scheduled run already opened a pull request today', { pulls: [open], now: '2026-12-27T22:19:00Z' }, 'already in #12']
])('Gate should not run when %s', async (_, setup, reason) => {
  const result = await runGate(setup);
  expect(result.ready).toBe('false');
  expect(result.component).toBeUndefined();
  expect(result.reason).toContain(reason);
});

test('Gate should pass on the numbers of the previous pull requests', async () => {
  expect((await runGate({ pulls: [open, { ...closed, number: 11 }] })).previous).toBe('#12, #11');
  expect((await runGate()).previous).toBe('');
});

test.each(['checkbox', 'Text Field', '- Checkbox', '../Checkbox'])('Gate should reject "%s", in the list or requested', async (name) => {
  await expect(runGate({ list: name })).rejects.toThrow(`components.txt: ${name}`);
  await expect(runGate({ requested: name })).rejects.toThrow(`Not valid: ${name}`);
});

test('Gate should look for the branch that the workflow uses', () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
  expect(read('../workflows/new-slick-component.md')).toContain(`branch-prefix: ${gate.BRANCH_PREFIX}\n`);
  expect(read('verify.sh')).toContain(`"${gate.BRANCH_PREFIX}$name"`);
});
