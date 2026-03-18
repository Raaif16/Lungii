# Launch Runbook

Quick reference for handling launch day issues.

---

## Quick Contacts

| Service | Contact | URL |
|---------|---------|-----|
| Vercel | Status page + support | https://vercel.com/status |
| EmailJS | Dashboard | https://dashboard.emailjs.com |
| Domain | Check your registrar | Varies |

---

## "Site is down"

1. Check [Vercel Status](https://vercel.com/status) — wait if incident reported
2. Check DNS: run `dig +short yourdomain.com` — should return Vercel IPs
3. Rollback: `git revert HEAD && git push` → redeploys automatically

---

## "Email form not working"

1. Check [EmailJS Dashboard](https://dashboard.emailjs.com) → Email History
2. Test manually: submit form on site, check browser console
3. Check Sentry for JavaScript errors related to form submission
4. Verify EmailJS service ID and template ID match production

---

## "Error spike in Sentry"

1. Open [Sentry dashboard](https://sentry.io) → Issues
2. Identify top error → check release timing (did it start after deploy?)
3. If deploy-related: rollback via `git revert` and redeploy
4. If external service: check their status page

---

## Pre-launch Checklist

- [ ] Lighthouse score ≥90 (run `npm run build && npm run preview`)
- [ ] Console zero errors (DevTools → Console)
- [ ] Email form tested end-to-end
- [ ] Mobile scroll test (iOS Safari + Android Chrome)
- [ ] All links functional (including privacy policy)
- [ ] Sentry dashboard shows test events

---

## Post-launch Monitoring

- **Week 1:** Check Sentry daily for new errors
- **Week 1:** Monitor email signup rate (EmailJS dashboard)
- **Ongoing:** Review Sentry weekly for trending issues

---

*Last updated: March 2026*
