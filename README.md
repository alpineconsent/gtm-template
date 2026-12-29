# AlpineConsent template for Google Tag Manager

Shows the [AlpineConsent](https://alpineconsent.com) cookie banner and passes the visitor's choice to your Google tags with Consent Mode v2.

## Set up

1. Copy the site key from your [AlpineConsent dashboard](https://alpineconsent.com/dashboard?tab=sites).
2. In Tag Manager, create a tag with this template and enter the site key. If the banner is already installed on the site, leave the site key empty.
3. Choose the trigger **Consent Initialization - All Pages**.
4. Preview the container, then publish it.

## What it does

Everything is denied until the visitor decides. A returning visitor's stored choice is applied before other tags run.

| Banner category | Google consent types |
|---|---|
| Statistics | `analytics_storage` |
| Marketing | `ad_storage`, `ad_user_data`, `ad_personalization` |
| Preferences | `functionality_storage`, `personalization_storage` |

## Tags that must wait for consent

Google tags adapt to denied consent, but they still load and can send signals without cookies. Other tags know nothing about consent. To hold a tag back completely:

1. In the tag, open **Consent Settings**, choose **Require additional consent for tag to fire** and add the consent type it needs.
2. Add a second trigger to the tag: a **Custom Event** named `alpineconsent_update`. It runs when the visitor makes a choice.
3. Under **Advanced Settings**, set the tag to fire **Once per page**.

Scripts that are written into the site itself, not loaded by Tag Manager, are not affected by this template.

## Help

[alpineconsent.com/contact](https://alpineconsent.com/contact)
