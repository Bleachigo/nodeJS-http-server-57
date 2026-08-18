const querystring = require('querystring');
const { sanitize, renderHTML, sendResponse } = require('./utils.js');

function handleStaticPage(res, title, description) {
  const html = renderHTML(title, `<h1>${title}</h1><p>${description}</p>`);
  sendResponse(res, 200, html);
}

function handleSubmit(req, res) {
  let body = '';
  const MAX_SIZE = 1024 * 1024;

  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > MAX_SIZE) {
      req.destroy();
      const html = renderHTML(
        'Error',
        '<h1>413 Payload Too Large</h1><p>Payload Too Large</p>',
      );
      sendResponse(res, 413, html);
    }
  });

  req.on('end', () => {
    if (body.length > MAX_SIZE) return;

    try {
      const parseData = querystring.parse(body);
      const name = parseData.name ? parseData.name.trim() : '';
      const email = parseData.email ? parseData.email.trim() : '';

      if (!name || !email) {
        const html = renderHTML(
          'Bad Request',
          '<h1>400 Bad Request</h1><p>Invalid form data</p>',
        );
        return sendResponse(res, 400, html);
      }

      const cleanName = sanitize(name);
      const cleanEmail = sanitize(email);

      const html = renderHTML(
        'Form Submitted',
        `<h1>Form Submitted</h1><p>${cleanName}</p><p>${cleanEmail}</p>`,
      );

      sendResponse(res, 200, html);
    } catch (error) {
      handleError(res, 500);
    }
  });
}

function handleError(res, status) {
  let title = 'Server Error';
  let message = 'Server Error';

  if (status === 404) {
    title = 'Not Found';
    message = 'Page Not Found';
  }

  const html = renderHTML(title, `<h1>${status} ${title}</h1><p>${message}</p>`);
  sendResponse(res, status, html);
}

module.exports = { handleStaticPage, handleSubmit, handleError };
