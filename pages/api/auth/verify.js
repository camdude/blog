import { getSubscriberByToken } from '../../../lib/api';
import { accessTokenCookie, subscriberFlagCookie, safeRedirectPath } from '../../../utils/subscriber';

export default async function handler(req, res) {
    const { token, redirect } = req.query

    if (!token) {
        return res.status(400).json({ error: 'No token provided' })
    }

    const subscriber = await getSubscriberByToken(token);

    if (!subscriber) {
        return res.redirect(307, '/blog?err=401')
    }

    // Long-lived cookies so they don't need the link again
    res.setHeader('Set-Cookie', [accessTokenCookie(token), subscriberFlagCookie()])

    res.redirect(307, safeRedirectPath(redirect))
}
