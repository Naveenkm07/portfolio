export const PRIVACYLEDGER_CONFIG = {
  tenantId: '70000007-0000-0000-0000-000000000007',
  consentIntakeUrl: 'https://sandbox-bff.privacyledger.ai/proxy/consent/v1/consents/public/intake',
  contactCollectionPointId: '01a0f128-5ac6-7cdc-be60-a684ca66baf8',
  collectionPointFormUrl:
    'https://sandbox-static.privacyledger.ai/collectionpoints/70000007-0000-0000-0000-000000000007/01a0dd12-597d-72a9-9f8c-ab101dd65ce6.html',
  dsrFormUrl:
    'https://sandbox-static.privacyledger.ai/dsrwebforms/70000007-0000-0000-0000-000000000007/01a1790b-5d6f-75c2-ab97-0954e3d8e74a.html',
  rightsPortalUrl: 'https://sandbox-rightsportal.privacyledger.ai/request-access',
};

/**
 * Captures explicit DPDPA contact-form consent into PrivacyLedger's public intake.
 * Returns the parsed ledger receipt or throws an Error if the intake rejects.
 */
export async function captureContactConsent({ name, email }) {
  const response = await fetch(PRIVACYLEDGER_CONFIG.consentIntakeUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Tenant-Id': PRIVACYLEDGER_CONFIG.tenantId,
    },
    body: JSON.stringify({
      collection_point_id: PRIVACYLEDGER_CONFIG.contactCollectionPointId,
      user_identifier: email,
      region: 'GLOBAL',
      source: 'portfolio-contact-form',
      ip_address: '',
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      referrer: typeof window !== 'undefined' ? window.location.href : '',
      data_elements: {
        EMAIL: email,
      },
      purposes: {},
      preferences: {},
      metadata: {
        name,
        channel: 'naveenkm07.netlify.app',
      },
    }),
  });

  if (!response.ok) {
    let detail = `Consent intake failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (typeof errBody?.detail === 'string') {
        detail = errBody.detail;
      } else if (Array.isArray(errBody?.detail) && errBody.detail.length > 0) {
        detail = errBody.detail.map((d) => d.msg || JSON.stringify(d)).join('; ');
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(detail);
  }

  return response.json();
}

/**
 * Opens the PrivacyLedger Cookie Preferences modal injected by the banner script.
 * Returns true if the preferences trigger was found and clicked.
 */
export function openCookiePreferences() {
  if (typeof document === 'undefined') return false;

  const buttons = Array.from(document.querySelectorAll('body > button'));
  const plButton = buttons.find((btn) => {
    const zIndex = window.getComputedStyle(btn).zIndex;
    return zIndex === '2147483645';
  });

  if (plButton) {
    plButton.click();
    return true;
  }
  return false;
}
