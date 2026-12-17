# Saud Sardar — Executive Portfolio

A premium personal portfolio for **Saud Sardar**, Senior Business Development and Operations Executive. Built with React, Vite, Tailwind CSS, Framer Motion and Express. No database is used.

## Stack

- **Frontend:** React 18, Vite 6, JavaScript, Tailwind CSS 3, React Router 6, Framer Motion, Lucide React
- **Backend:** Node.js, Express 4, express-validator, express-rate-limit, Helmet
- **Email delivery:** Google Apps Script Web App with `MailApp.sendEmail()` through the owner's Gmail account. No Resend, no SMTP, no paid email provider and no custom domain.
- **Data:** Structured JavaScript data files in `client/src/data/`
- **Database:** None

## Project Structure

```text
.
├── client/
│   ├── public/                  # Favicon, manifest, robots.txt, social image, icons
│   ├── src/
│   │   ├── assets/              # Optimized portrait images
│   │   ├── components/          # Navbar, Footer, ContactForm, Reveal, SectionHeader
│   │   ├── data/                # Profile, experience, expertise, industries, education
│   │   ├── hooks/               # useActiveSection
│   │   ├── pages/               # HomePage, NotFoundPage
│   │   ├── sections/            # Hero, About, Experience, Expertise, Industries, Education, PersonalProfile, Contact
│   │   ├── styles/              # Tailwind entry and shared component classes
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
├── google-apps-script/
│   └── Code.gs                  # Complete Google Apps Script email relay
├── server/
│   ├── config/env.js
│   ├── controllers/contactController.js
│   ├── data/                    # Saved messages (runtime, gitignored)
│   ├── middleware/              # Validation, rate limiting, error handling
│   ├── public/                  # Saud-Sardar-Resume.pdf
│   ├── routes/                  # /api/health and /api/contact
│   ├── scripts/generate-resume.js
│   ├── services/                # Message storage and Google Apps Script email delivery
│   ├── .env.example
│   └── server.js
├── package.json
└── README.md
```

## Installation

Requirements: Node.js 20 or newer and npm.

```bash
npm run install:all
```

This installs the root, client and server dependencies.

Create `server/.env` from `server/.env.example` to configure local email delivery.

## Run Locally

```bash
npm run dev
```

- Frontend: http://127.0.0.1:5173
- Backend API: http://127.0.0.1:5000
- Health check: http://127.0.0.1:5000/api/health

The Vite dev server proxies `/api` and `/resume` to the Express server.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run install:all` | Install root, client and server dependencies |
| `npm run dev` | Run the Express API and Vite frontend together |
| `npm run dev:client` | Run only the Vite frontend |
| `npm run dev:server` | Run only the Express API with file watching |
| `npm run build` | Build the production frontend to `client/dist` |
| `npm start` | Start Express and serve the built frontend and API |
| `npm run resume` | Regenerate `server/public/Saud-Sardar-Resume.pdf` |

## Environment Variables

Copy `server/.env.example` to `server/.env` and update as needed:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Set to `production` on a live server |
| `HOST` | `127.0.0.1` in development, `0.0.0.0` in production | Bind address |
| `PORT` | `5000` | API server port |
| `CLIENT_ORIGIN` | `http://127.0.0.1:5173,http://localhost:5173` | Comma-separated allowed frontend origins for a separate frontend host. Same-origin requests are allowed automatically |
| `GOOGLE_APPS_SCRIPT_URL` | empty | Deployed Google Apps Script Web App URL ending in `/exec`. Required for email delivery |
| `APPS_SCRIPT_SHARED_SECRET` | empty | Optional shared secret. If used, it must match the `SHARED_SECRET` script property in Apps Script |

All contact form messages are sent to **saud.sardar20689@gmail.com**. This recipient is fixed in both `server/config/env.js` and `google-apps-script/Code.gs`. Visitors cannot choose another recipient.

## Google Apps Script Setup

The complete script is in [`google-apps-script/Code.gs`](google-apps-script/Code.gs).

A. Go to https://script.google.com/home and click **New project**. Name it `Saud Sardar Portfolio Contact`.

B. Open `google-apps-script/Code.gs` from this project and paste the complete contents into the Apps Script editor, replacing the default code.

C. Click **Save** (disk icon).

D. Click **Deploy** → **New deployment**. Click the gear icon next to **Select type** and choose **Web app**.

E. Set **Execute as** to **Me**. This must be the Gmail account that should send and receive the email. Sign in with `saud.sardar20689@gmail.com` if asked.

F. Set **Who has access** to **Anyone**. This is required so the Express server can call the Web App without a Google login. If **Anyone** is not shown, your account type or Google Workspace administrator policy does not permit anonymous web apps. In that case, the server-to-server integration cannot run until the policy allows it. Do not choose "Anyone with a Google account".

G. Authorize the required permission. If Google shows an authorization prompt, choose `saud.sardar20689@gmail.com`, click **Advanced** → **Go to Saud Sardar Portfolio Contact (unsafe)** → **Allow**. The permission allows the script to send email as you. If no prompt appears during deployment, open the editor, select `doGet` from the function list and click **Run** once to trigger the prompt, then approve it.

H. Click **Deploy**. Copy the **Web app URL**. It must end in `/exec`, for example `https://script.google.com/macros/s/DEPLOYMENT_ID/exec`. Do not use the `/dev` URL.

I. Add the copied URL to the server environment:
   - Locally: put it in `server/.env` as `GOOGLE_APPS_SCRIPT_URL=...`.
   - On Render: add `GOOGLE_APPS_SCRIPT_URL` in the service **Environment** tab.

If you change `Code.gs` later, use **Deploy** → **Manage deployments** → **Edit** (pencil) → **Version: New version** → **Deploy**. This keeps the same `/exec` URL.

### Optional Shared Secret

For stronger protection against misuse of the Web App URL:

1. In the Apps Script editor, open **Project Settings** → **Script properties** → **Add script property**.
2. Add `SHARED_SECRET` with a long random value.
3. Add the same value as `APPS_SCRIPT_SHARED_SECRET` in `server/.env` or Render.
4. Redeploy a new version if you changed the script.

If `SHARED_SECRET` is not set in Apps Script, the secret check is skipped. If you set it, you must set the matching server variable.

## How Email Delivery Works

1. React submits the contact form to `POST /api/contact`.
2. Express validates the fields and applies the existing rate limit of 8 submissions per 15 minutes per IP address.
3. Express saves a backup copy to `server/data/messages.jsonl`.
4. Express sends a JSON `POST` request to `GOOGLE_APPS_SCRIPT_URL` using HTTPS. The request timeout is 12 seconds.
5. Apps Script Web Apps redirect responses. Express follows up to 5 redirects manually:
   - A `301`, `302` or `303` response after the POST is followed with `GET`.
   - `307` and `308` responses keep the request method.
   - Only HTTPS URLs on `script.google.com` and `*.googleusercontent.com` are accepted.
6. Apps Script validates the payload, checks the honeypot field, builds the HTML and plain-text email, and calls `MailApp.sendEmail()` with:
   - `to`: `saud.sardar20689@gmail.com`
   - `replyTo`: the visitor's email address
   - `subject`: `Portfolio enquiry: <subject>`
   - `body` and `htmlBody`: visitor name, email, phone, subject, submission date and time, and complete message
7. Express reads the final response and returns success **only** when it is valid JSON with `success: true`. An HTML login page, an error page, a redirect loop, a non-JSON response or a JSON error is treated as a failure.

The Apps Script URL stays on the server. It is never sent to the browser, and no Google credentials or tokens are used in React.

## API Responses

Success (`HTTP 201`) only after Apps Script confirms `MailApp.sendEmail()` completed:

```json
{
  "success": true,
  "delivered": true,
  "message": "Thank you. Your message has been sent to Saud."
}
```

Failure (`HTTP 502`, `503` or `504`):

```json
{
  "success": false,
  "delivered": false,
  "code": "EMAIL_DELIVERY_FAILED",
  "message": "Your message could not be emailed right now. Please try again or email Saud directly at saud.sardar20689@gmail.com."
}
```

| Code | HTTP status | Meaning |
| --- | --- | --- |
| `EMAIL_NOT_CONFIGURED` | `503` | `GOOGLE_APPS_SCRIPT_URL` is missing or is not a trusted Google Apps Script URL |
| `EMAIL_TIMEOUT` | `504` | The Apps Script request exceeded 12 seconds |
| `EMAIL_SEND_FAILED` | `502` | Apps Script reported that `MailApp.sendEmail()` failed |
| `EMAIL_SERVICE_INVALID_RESPONSE` | `502` | The final response was HTML, non-JSON or otherwise unconfirmed |
| `EMAIL_DELIVERY_FAILED` | `502` | Network error, HTTP error, redirect problem, or Apps Script rejection |

Raw errors and the Apps Script URL are logged only on the server. Visitors see safe, honest messages. The frontend shows success only when `delivered` is `true`, keeps the form filled on failure, and blocks duplicate submissions while a request is pending.

## API

- `GET /api/health` — health check
- `POST /api/contact` — JSON body: `name`, `email`, optional `phone`, optional `subject`, `message`; hidden honeypot field `website`
- `GET /resume/Saud-Sardar-Resume.pdf` — downloadable resume PDF

## Deployment on Render (Free Web Service)

The project runs as one Node web service that serves both the built frontend and the API.

1. Push the project to a Git repository.
2. In Render, create a **Web Service** from the repository.
3. Runtime: Node 20 or newer.
4. Build command:

```bash
npm run install:all && npm run build
```

5. Start command:

```bash
npm start
```

6. Health check path: `/api/health`
7. Add environment variables in the Render service **Environment** tab:
   - `NODE_ENV=production`
   - `GOOGLE_APPS_SCRIPT_URL` — the deployed Apps Script Web App URL ending in `/exec`
   - `APPS_SCRIPT_SHARED_SECRET` — optional; only if you enabled `SHARED_SECRET` in Apps Script
   - `CLIENT_ORIGIN` — optional; only needed when a separate frontend origin calls the API
8. Do not set `HOST`. In production the server binds to `0.0.0.0`. Render provides `PORT`.

Render notes:

- The server calls Google Apps Script over outbound HTTPS on port 443. No SMTP port, paid email provider or custom domain is needed. This works on Render's free web service.
- Free services spin down after inactivity, so the first request after a pause can be slow. The Apps Script request itself times out after 12 seconds.
- Do not commit `server/.env`. Enter `GOOGLE_APPS_SCRIPT_URL` in the Render dashboard.
- `server/data/messages.jsonl` is a local backup and can be reset on redeploy. Gmail delivery through Apps Script is the primary path.
- Consumer Gmail accounts have a daily Apps Script email quota. Check current Google Apps Script quotas for your account.

## Testing

1. Start the API with `GOOGLE_APPS_SCRIPT_URL` set.
2. Submit the contact form at http://127.0.0.1:5173.
3. The API should return `201` with `"delivered": true`.
4. Check the Gmail inbox for `saud.sardar20689@gmail.com`.
5. Open the email and confirm the Reply-To address is the visitor's email.
6. Check the Apps Script **Executions** page for a successful run.
7. Submit invalid data and confirm Express rejects it with `422`.
8. Remove `GOOGLE_APPS_SCRIPT_URL` or use an invalid URL and confirm the API returns an error and the UI does not show success.

The email is only marked as sent when Apps Script returns `success: true` after `MailApp.sendEmail()` finishes. If the Apps Script URL or Gmail authorization is not set up, the API returns an honest error and the email is not sent.

## Content Updates

- Profile, contact details and section labels: `client/src/data/profile.js`
- Work history: `client/src/data/experience.js`
- Expertise groups: `client/src/data/expertise.js`
- Industry content: `client/src/data/industries.js`
- Education: `client/src/data/education.js`
- Email relay script: `google-apps-script/Code.gs`
- Resume PDF text: `server/scripts/generate-resume.js`, then run `npm run resume`
