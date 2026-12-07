// Cookie banner (vanilla-cookieconsent v3).
// Scripts marked type="text/plain" data-category="analytics" only run after "Accept".
// "Reject" (or withdrawing consent later) deletes the Google Analytics cookies via autoClear.
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

const privacyUrl = `${import.meta.env.BASE_URL}privacy.html`
const GA_ID = 'G-8Y7DH996X1' // same ID as the GA4 script in index.html

// Withdrawing consent: switch the running GA script off before the page reloads.
// Otherwise it writes the _ga_<ID> session cookie again after autoClear removed it.
function stopAnalytics() {
  window[`ga-disable-${GA_ID}`] = true // Google's official opt-out flag
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'denied' })
  }
  CookieConsent.eraseCookies(/^_ga/)
}

CookieConsent.run({
  guiOptions: {
    consentModal: {
      layout: 'box',
      position: 'bottom right',
      equalWeightButtons: true, // Accept and Reject look equally important
    },
  },

  // Runs on every page load once a choice exists: if analytics is rejected, no _ga cookie may survive
  onConsent: () => {
    if (!CookieConsent.acceptedCategory('analytics')) {
      CookieConsent.eraseCookies(/^_ga/)
    }
  },

  onChange: ({ changedCategories }) => {
    if (changedCategories.includes('analytics') && !CookieConsent.acceptedCategory('analytics')) {
      stopAnalytics()
    }
  },

  categories: {
    necessary: {
      enabled: true,
      readOnly: true, // only cc_cookie, which stores the visitor's choice
    },
    analytics: {
      autoClear: {
        cookies: [{ name: /^_ga/ }], // _ga and _ga_<ID>
        reloadPage: true, // withdrawing consent reloads, so the already-running GA script stops too
      },
    },
  },

  language: {
    default: 'en',
    translations: {
      en: {
        consentModal: {
          title: 'Cookies on Daedalus',
          description:
            'With your permission we use Google Analytics to count visits and see which parts of this page are used. If you reject, no analytics cookies are set.',
          acceptAllBtn: 'Accept',
          acceptNecessaryBtn: 'Reject',
          footer: `<a href="${privacyUrl}">Privacy &amp; Cookie policy</a>`,
        },
        preferencesModal: {
          sections: [], // not used: the banner only offers Accept / Reject
        },
      },
    },
  },
})
