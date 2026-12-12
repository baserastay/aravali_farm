// CloudFront Function (viewer request), runtime cloudfront-js-2.0.
// The static export writes pages as /farmhouse.html; this serves them at /farmhouse.
function handler(event) {
  var req = event.request
  var uri = req.uri
  if (uri === '/' ) { req.uri = '/index.html'; return req }
  if (uri.endsWith('/')) uri = uri.slice(0, -1)
  var last = uri.split('/').pop()
  if (last.indexOf('.') === -1) req.uri = uri + '.html'
  return req
}
