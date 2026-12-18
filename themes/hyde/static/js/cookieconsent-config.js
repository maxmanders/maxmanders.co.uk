// Cookie consent for Google Analytics; see /privacy/ and
// https://cookieconsent.orestbida.com/reference/configuration-reference.html
CookieConsent.run({
  guiOptions: {
    consentModal: {
      layout: 'box',
      position: 'bottom right',
      equalWeightButtons: true
    },
    preferencesModal: {
      layout: 'box',
      equalWeightButtons: true
    }
  },

  categories: {
    necessary: {
      enabled: true,
      readOnly: true
    },
    analytics: {
      autoClear: {
        cookies: [{ name: /^_ga/ }],
        reloadPage: true
      }
    }
  },

  language: {
    default: 'en',
    translations: {
      en: {
        consentModal: {
          title: 'Cookies',
          description: 'I\'d like to use Google Analytics cookies to see which posts people read. They\'re only set if you accept, and you can change your mind at any time. See the <a href="/privacy/">privacy policy</a> for details.',
          acceptAllBtn: 'Accept',
          acceptNecessaryBtn: 'Reject',
          showPreferencesBtn: 'Manage preferences'
        },
        preferencesModal: {
          title: 'Cookie preferences',
          acceptAllBtn: 'Accept all',
          acceptNecessaryBtn: 'Reject all',
          savePreferencesBtn: 'Save preferences',
          closeIconLabel: 'Close',
          sections: [
            {
              description: 'Choose which cookies this site can set. See the <a href="/privacy/">privacy policy</a> for details.'
            },
            {
              title: 'Strictly necessary',
              description: 'Remembers your cookie choice so you aren\'t asked on every page.',
              linkedCategory: 'necessary',
              cookieTable: {
                headers: { name: 'Cookie', description: 'Purpose', duration: 'Expires' },
                body: [
                  { name: 'cc_cookie', description: 'Stores your cookie choice', duration: '6 months' }
                ]
              }
            },
            {
              title: 'Analytics',
              description: 'Google Analytics, to count visits and see which posts people read. The reports are aggregated: I can\'t identify you from them.',
              linkedCategory: 'analytics',
              cookieTable: {
                headers: { name: 'Cookie', description: 'Purpose', duration: 'Expires' },
                body: [
                  { name: '_ga', description: 'Distinguishes visitors', duration: '2 years' },
                  { name: '_ga_W55NHFY00X', description: 'Keeps track of your visit', duration: '2 years' }
                ]
              }
            }
          ]
        }
      }
    }
  }
});
