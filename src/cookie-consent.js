// Cookie banner (vanilla-cookieconsent v3).
// Scripts marked type="text/plain" data-category="analytics" only run after "Accept".
// "Reject" (or withdrawing consent later) deletes the Google Analytics cookies via autoClear.
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

const privacyUrl = `${import.meta.env.BASE_URL}privacy.html`

CookieConsent.run({
  guiOptions: {
    consentModal: {
      layout: 'box',
      position: 'bottom right',
      equalWeightButtons: true, // Accept and Reject look equally important
    },
  },

  categories: {
    necessary: {
      enabled: true,
      readOnly: true, // only cc_cookie, which stores the visitor's choice
    },
    analytics: {
      autoClear: {
        cookies: [{ name: /^_ga/ }], // _ga and _ga_<ID>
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
