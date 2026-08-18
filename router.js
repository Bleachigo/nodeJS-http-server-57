const { handleStaticPage, handleSubmit, handleError } = require('./handlers.js');

function route(req, res) {
  const { method, url } = req;

  try {
    if (method === 'GET') {
      switch (url) {
        case '/':
          return handleStaticPage(res, 'Home', 'Welcome to the home page');
        case '/about':
          return handleStaticPage(res, 'About', 'Learn more about us');
        case '/contact':
          return handleStaticPage(res, 'Contact', 'Get in touch');
        default:
          return handleError(res, 404);
      }
    }

    if (method === 'POST' && url === '/submit') return handleSubmit(req, res);

    return handleError(res, 404);
  } catch (error) {
    console.error(error);
    handleError(res, 500);
  }
}

module.exports = { route };
