/*
 * affiliateConfig.js
 * ------------------------------------------------------------------
 * All affiliate IDs live here. To plug in real IDs, replace the
 * placeholder text between the quotes. Nothing else needs changing.
 *
 *   bookingAid           Booking.com partner ID (the "aid" number).
 *   travelpayoutsMarker  Travelpayouts marker (only used if
 *                        useTravelpayouts is set to true).
 *   viatorPid            Viator partner ID (the "pid" value).
 *
 * While a value still starts with "YOUR_", the site links to the
 * normal public search page, so every link works before sign-up.
 * ------------------------------------------------------------------
 */
window.AFFILIATE_CONFIG = {
  bookingAid: "YOUR_BOOKING_AID",
  travelpayoutsMarker: "YOUR_TRAVELPAYOUTS_MARKER",
  viatorPid: "YOUR_VIATOR_PID",

  // Set to true to send stay links through Travelpayouts instead of a direct Booking.com link.
  useTravelpayouts: false,

  // Travelpayouts campaign settings for Booking.com (only used when useTravelpayouts is true).
  travelpayoutsPromoId: "YOUR_PROMO_ID",
  travelpayoutsCampaignId: "YOUR_CAMPAIGN_ID",

  // Viator "mcid" for partner links. 42383 is the standard partner value.
  viatorMcid: "42383"
};
