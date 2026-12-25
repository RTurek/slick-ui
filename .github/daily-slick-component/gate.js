// Decides whether the daily-slick-component workflow runs today, and which component it builds.

const fs = require('fs');
const path = require('path');

// How this workflow's pull requests are recognized: must match branch-prefix in the workflow file.
const BRANCH_PREFIX = 'daily-component/';
const LIST = '.github/daily-slick-component/components.txt';

const nextComponent = (root) => {
  const names = fs.readFileSync(path.join(root, LIST), 'utf8')
    .split('\n')
    .map((line) => line.replace(/#.*/, '').trim())
    .filter(Boolean);

  const invalid = names.filter((name) => !/^[A-Z][A-Za-z]+$/.test(name));
  if (invalid.length) {
    throw new Error(`${LIST} takes one MUI component name per line. Not valid: ${invalid.join(', ')}`);
  }

  return names.find((name) => !fs.existsSync(path.join(root, 'src/components', name)));
};

// A later "request changes" or a dismissal cancels an approval. A later comment does not.
const isApprovedBy = (login, reviews) => {
  const verdicts = reviews.filter(({ user, state }) => user?.login === login && state !== 'COMMENTED');
  return verdicts.length > 0 && verdicts[verdicts.length - 1].state === 'APPROVED';
};

const gate = async ({
  github, context, core, override = false, root = path.join(__dirname, '../..')
}) => {
  const { owner, repo } = context.repo;

  const skip = async (reason) => {
    core.setOutput('ready', 'false');
    core.notice(reason);
    await core.summary.addRaw(reason).write();
  };

  const pulls = await github.paginate(github.rest.pulls.list, {
    owner, repo, state: 'all', sort: 'created', direction: 'desc', per_page: 100
  });
  const ours = pulls.filter(({ head }) => (
    head.ref.startsWith(BRANCH_PREFIX) && head.repo?.full_name === `${owner}/${repo}`
  ));
  const previous = ours.find(({ state }) => state === 'open') || ours[0];

  if (previous?.state === 'open') {
    await skip(`Waiting for @${owner} to approve and merge #${previous.number}.`);
    return;
  }

  if (previous && !override) {
    if (!previous.merged_at) {
      await skip(`#${previous.number} was closed without being merged. To carry on, run this workflow manually with its box checked. To skip that component, delete it from ${LIST} first.`);
      return;
    }

    const reviews = await github.paginate(github.rest.pulls.listReviews, {
      owner, repo, pull_number: previous.number, per_page: 100
    });
    if (!isApprovedBy(owner, reviews)) {
      await skip(`#${previous.number} was merged without an approval from @${owner}. To carry on, approve it now (merged pull requests can still be approved).`);
      return;
    }
  }

  const component = nextComponent(root);
  if (!component) {
    await skip(`Every component in ${LIST} has been built. Add more to carry on.`);
    return;
  }

  core.setOutput('ready', 'true');
  core.setOutput('component', component);
  core.setOutput('previous', previous ? previous.number : '');
};

module.exports = gate;
module.exports.BRANCH_PREFIX = BRANCH_PREFIX;
