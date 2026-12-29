const JSON = require('JSON');
const createQueue = require('createQueue');
const encodeUriComponent = require('encodeUriComponent');
const gtagSet = require('gtagSet');
const injectScript = require('injectScript');
const localStorage = require('localStorage');
const setDefaultConsentState = require('setDefaultConsentState');
const updateConsentState = require('updateConsentState');

const LOADER_URL = 'https://api.alpineconsent.com/js/site-loader.js';

const toConsentState = (consent) => {
  const state = (allowed) => allowed ? 'granted' : 'denied';
  return {
    ad_storage: state(consent.marketing),
    ad_user_data: state(consent.marketing),
    ad_personalization: state(consent.marketing),
    analytics_storage: state(consent.statistics),
    functionality_storage: state(consent.preferences),
    personalization_storage: state(consent.preferences)
  };
};

gtagSet('developer_id.dYzJlYW', true);
gtagSet('ads_data_redaction', data.adsDataRedaction === true);
gtagSet('url_passthrough', data.urlPassthrough === true);

// Nothing is allowed until the visitor decides.
const defaults = toConsentState({});
defaults.wait_for_update = 500;
setDefaultConsentState(defaults);

// A returning visitor has already decided. Read here, not from the banner,
// so that the first tags of the page already know it.
const stored = JSON.parse(localStorage.getItem('alpineconsent_v1') || 'null');
if (stored && stored.version === 1 && stored.consent) {
  updateConsentState(toConsentState(stored.consent));
}

// The banner calls every function in this queue after a decision.
createQueue('alpineConsentListeners')((consent) => {
  updateConsentState(toConsentState(consent));
  // Trigger for tags that were held back until now.
  createQueue('dataLayer')({event: 'alpineconsent_update'});
});

if (data.siteKey) {
  const url = LOADER_URL + '?siteKey=' + encodeUriComponent(data.siteKey);
  injectScript(url, data.gtmOnSuccess, data.gtmOnFailure, LOADER_URL);
} else {
  data.gtmOnSuccess();
}
