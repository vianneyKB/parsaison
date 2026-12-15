/** Base URL of the WordPress/WooCommerce backend. Orders, payments and vendor dashboards live there. */
export const WC_STORE_URL = (process.env.WC_STORE_URL ?? "https://parsaison.com").replace(/\/$/, "");

export const COUNTRIES = ["DR Congo", "South Africa", "Zambia", "Zimbabwe"];

export const LINKS = {
  byOrder: `${WC_STORE_URL}/by-order/`,
  shein: `${WC_STORE_URL}/shein-shopping-assistance/`,
  vendorOnboarding: `${WC_STORE_URL}/vendor-onboarding/`,
  account: `${WC_STORE_URL}/my-account/`,
  orderTracking: `${WC_STORE_URL}/order-tracking/`,
  returns: `${WC_STORE_URL}/refund_returns/`,
  terms: `${WC_STORE_URL}/terms-and-conditions/`,
  privacy: `${WC_STORE_URL}/privacy-policy/`,
};
