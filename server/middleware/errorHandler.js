export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'API route not found.' });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'Request body is too large.' });
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
  }

  const status = Number(err?.status) || 500;

  if (status >= 500) {
    console.error('[server] Unhandled error:', err);
  }

  if (req.path.startsWith('/api')) {
    return res.status(status).json({
      success: false,
      message:
        status === 403
          ? 'Request origin is not allowed.'
          : 'An unexpected server error occurred. Please try again later.',
    });
  }

  return res.status(status).send(status === 404 ? 'Not found' : 'Server error');
}
