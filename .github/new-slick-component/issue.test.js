const openIssue = require('./issue.js');

const run = async (openItems) => {
  const outputs = {};
  const create = jest.fn(async () => ({ data: { number: 20 } }));
  await openIssue({
    component: 'Checkbox',
    context: { repo: { owner: 'RTurek', repo: 'slick-ui' }, serverUrl: 'https://github.com', runId: 99 },
    core: { setOutput: (name, value) => { outputs[name] = value; } },
    github: { rest: { issues: { create } }, paginate: async () => openItems }
  });
  return { outputs, create };
};

test('Issue should be opened for a new component', async () => {
  const { outputs, create } = await run([
    { number: 7, title: 'Add Checkbox component', pull_request: {} },
    { number: 8, title: 'Add Radio component' }
  ]);
  expect(create).toHaveBeenCalledTimes(1);
  expect(create.mock.calls[0][0]).toMatchObject({ title: 'Add Checkbox component', labels: ['enhancement'] });
  expect(create.mock.calls[0][0].body).toContain('https://github.com/RTurek/slick-ui/actions/runs/99');
  expect(outputs.number).toBe(20);
});

test('Issue should be reused when an earlier attempt left it open', async () => {
  const { outputs, create } = await run([{ number: 9, title: 'Add Checkbox component' }]);
  expect(create).not.toHaveBeenCalled();
  expect(outputs.number).toBe(9);
});
