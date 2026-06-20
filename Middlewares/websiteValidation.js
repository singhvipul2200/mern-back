const dns = require('dns').promises;
const { URL } = require('url');

/**
 * Middleware to validate that `CompanyWebsite` in the request body resolves via DNS.
 * Allows URLs with or without protocol. Returns 400 if the hostname cannot be resolved.
 */
module.exports = async function websiteValidation(req, res, next) {
  try {
    const raw = req.body && req.body.CompanyWebsite;
    if (!raw) return next();

    let candidate = raw;
    if (!/^https?:\/\//i.test(candidate)) candidate = `https://${candidate}`;

    let hostname;
    try {
      const parsed = new URL(candidate);
      hostname = parsed.hostname;
    } catch (err) {
      return res.status(400).json({ success: false, message: 'CompanyWebsite is not a valid URL' });
    }

    // Try IPv4/IPv6 lookup first, then MX records as fallback
    try {
      await dns.lookup(hostname);
      return next();
    } catch (e) {
      try {
        const mx = await dns.resolveMx(hostname);
        if (mx && mx.length) return next();
      } catch (e2) {
        // fall through
      }
    }

    return res.status(400).json({ success: false, message: 'CompanyWebsite domain cannot be resolved via DNS' });
  } catch (err) {
    return next(err);
  }
};
