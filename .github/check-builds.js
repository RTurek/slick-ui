// Renders a component from both builds in dist/, the way an app on a server would.

const { createElement } = require('react');
const { renderToString } = require('react-dom/server');

const render = ({ Chip }) => renderToString(createElement(Chip, { label: 'It works' }));

render(require('@rturek/slick-ui'));
import('@rturek/slick-ui').then(render);
