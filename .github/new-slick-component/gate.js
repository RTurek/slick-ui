// Decides which component the new-slick-component workflow builds, if there is one left.

const fs = require('fs');
const path = require('path');

// How this workflow's pull requests are recognized: must match branch-prefix in the workflow file.
const BRANCH_PREFIX = 'new-component/';
const LIST = '.github/new-slick-component/components.txt';

const readList = (root) => fs.readFileSync(path.join(root, LIST), 'utf8')
  .split('\n')
  .map((line) => line.replace(/#.*/, '').trim())
  .filter(Boolean);

const skip = async (core, reason) => {
  core.setOutput('ready', 'false');
  core.notice(reason);
  await core.summary.addRaw(reason).write();
};

const gate = async ({
  github, context, core, requested = '', root = path.join(__dirname, '../..'), now = new Date()
}) => {
  const { owner, repo } = context.repo;

  const names = requested ? [requested] : readList(root);
  const invalid = names.filter((name) => !/^[A-Z][A-Za-z]+$/.test(name));
  if (invalid.length) {
    throw new Error(`Component names look like TextField. Not valid${requested ? '' : ` in ${LIST}`}: ${invalid.join(', ')}`);
  }

  const pulls = await github.paginate(github.rest.pulls.list, {
    owner, repo, state: 'all', sort: 'created', direction: 'desc', per_page: 100
  });
  const ours = pulls.filter(({ head }) => (
    head.ref.startsWith(BRANCH_PREFIX) && head.repo?.full_name === `${owner}/${repo}`
  ));

  // Only one a day on a schedule, so the catch-up run doesn't build a second one.
  const today = now.toISOString().slice(0, 10);
  const todays = ours.find(({ created_at: created }) => created.startsWith(today));
  if (context.eventName === 'schedule' && todays) {
    await skip(core, `Today's component is already in #${todays.number}.`);
    return;
  }

  // The dash is there because the workflow adds a random suffix to the branch.
  // A closed pull request counts too, unless someone asks for that component again.
  const hasPull = (name) => ours.some(({ head, state }) => (
    head.ref.startsWith(`${BRANCH_PREFIX}${name}-`) && (state === 'open' || !requested)
  ));
  const component = names.find((name) => (
    !fs.existsSync(path.join(root, 'src/components', name)) && !hasPull(name)
  ));

  if (!component) {
    await skip(core, requested
      ? `${requested} is already in src/components or in an open pull request.`
      : `Every component in ${LIST} has been built or has a pull request. Add more to carry on.`);
    return;
  }

  core.setOutput('ready', 'true');
  core.setOutput('component', component);
  core.setOutput('previous', ours.map(({ number }) => `#${number}`).join(', '));
};

module.exports = gate;
module.exports.BRANCH_PREFIX = BRANCH_PREFIX;
