import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

import { HelmetProvider } from 'react-helmet-async'
import * as Sentry from '@sentry/react'

// Initialize Sentry before React renders to capture all errors
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,
    release: import.meta.env.VITE_APP_VERSION || 'development',
    sampleRate: 1.0,
    // Sanitize PII before sending to Sentry
    beforeSend(event) {
      // Remove user email from contexts if present
      if (event.user?.email) {
        event.user.email = '[REDACTED]'
      }
      // Remove user IP if captured
      if (event.request?.env?.REMOTE_ADDR) {
        delete event.request.env.REMOTE_ADDR
      }
      // Sanitize error messages that might contain PII
      if (event.exception?.values) {
        event.exception.values.forEach((exception) => {
          if (exception.value) {
            // Simple email regex to redact emails from error messages
            exception.value = exception.value.replace(
              /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
              '[REDACTED_EMAIL]'
            )
          }
        })
      }
      return event
    },
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)
