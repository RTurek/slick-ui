// Opens the issue for the component being built. Reuses it if an earlier attempt left it open.

module.exports = async ({
  github, context, core, component
}) => {
  const { owner, repo } = context.repo;
  const title = `Add ${component} component`;

  const open = await github.paginate(github.rest.issues.listForRepo, {
    owner, repo, state: 'open', per_page: 100
  });
  let issue = open.find((item) => item.title === title && !item.pull_request);

  if (!issue) {
    const run = `${context.serverUrl}/${owner}/${repo}/actions/runs/${context.runId}`;
    ({ data: issue } = await github.rest.issues.create({
      owner,
      repo,
      title,
      labels: ['enhancement'],
      body: `Add a slick \`${component}\`, built on the MUI component of the same name.

It is done when there is:

- a component in \`src/components/${component}\`, exported from \`src/index.ts\`
- a Storybook entry covering its variants and states
- snapshot, behavior, accessibility and story tests
- a pull request with a few screenshots of it in Storybook

The [New Slick Component workflow](${run}) is working on this and will open a pull request that closes this issue.`
    }));
  }

  core.setOutput('number', issue.number);
};
