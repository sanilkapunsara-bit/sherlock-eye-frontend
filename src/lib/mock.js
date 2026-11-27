// Placeholder data so the UI renders without a backend. Replace with TanStack Query hooks.
export const stats = { totalScans: 128450, totalScamsDetected: 21908, totalVerifiedReports: 3412 };

export const scanResult = {
  submittedUrl: "combank-lk-verify.xyz/login",
  verdict: "SCAM",
  riskScore: 94,
  impersonatedBrand: "Commercial Bank of Ceylon",
  officialOriginalUrl: "https://www.combank.lk",
  reasons: [
    "The domain imitates combank.lk and asks for banking credentials.",
    "The domain was registered 6 days ago.",
    "Flagged as phishing by Google Safe Browsing.",
  ],
  signals: { domainAgeDays: 6, sslValid: true, safeBrowsingFlagged: true, typosquattingScore: 91 },
};

export function mockScanForUrl(rawUrl) {
  const normalized = rawUrl.trim().toLowerCase();
  if (normalized.includes("daraz.lk") || normalized.includes("combank.lk") || normalized.includes("sampath.lk")) {
    return {
      submittedUrl: rawUrl.trim(),
      verdict: "LEGIT",
      riskScore: 6,
      impersonatedBrand: null,
      officialOriginalUrl: null,
      reasons: [
        "Matches an established official Sri Lankan domain.",
        "Long domain registration history with valid TLS certificate.",
        "No phishing or malware flags in Google Safe Browsing.",
      ],
      signals: { domainAgeDays: 3420, sslValid: true, safeBrowsingFlagged: false, typosquattingScore: 0 },
    };
  }
  if (normalized.includes("gift") || normalized.includes("promo") || normalized.includes("offer") || normalized.includes(".top")) {
    return {
      submittedUrl: rawUrl.trim(),
      verdict: "SUSPICIOUS",
      riskScore: 58,
      impersonatedBrand: null,
      officialOriginalUrl: null,
      reasons: [
        "Recently registered promotional domain with aggressive reward wording.",
        "Low brand similarity score, but pattern matches common SMS lure pages.",
        "Do not enter OTPs, NIC numbers, or card details on this site.",
      ],
      signals: { domainAgeDays: 34, sslValid: true, safeBrowsingFlagged: false, typosquattingScore: 42 },
    };
  }
  return { ...scanResult, submittedUrl: rawUrl.trim() };
}

export const history = [
  { url: "combank-lk-verify.xyz", verdict: "SCAM", score: 94, time: "2 min ago" },
  { url: "www.daraz.lk/products", verdict: "LEGIT", score: 6, time: "7 min ago" },
  { url: "d1alog-offers.xyz", verdict: "SCAM", score: 89, time: "14 min ago" },
  { url: "free-data-gift.top", verdict: "SUSPICIOUS", score: 58, time: "21 min ago" },
  { url: "www.sampath.lk", verdict: "LEGIT", score: 3, time: "38 min ago" },
  { url: "slpost-parcel-fee.top", verdict: "SCAM", score: 91, time: "44 min ago" },
  { url: "www.dialog.lk/reload", verdict: "LEGIT", score: 4, time: "52 min ago" },
];

export const shopReport = {
  query: "Beauty Life Shop",
  trustScore: 28,
  riskLevel: "HIGH",
  internalReportCount: 4,
  internalSummary: "Four members reported paying by bank transfer and never receiving the order. Two reports share the same phone number.",
  social: {
    TikTok:    ["Several comments on recent videos say orders never arrived.", "Account created 5 weeks ago."],
    Facebook:  ["Page has no reviews and hides comments.", "A buyer group warns about the same phone number."],
    Instagram: ["Profile uses stock product photos.", "No customer-tagged posts."],
    Reddit:    ["One thread in r/srilanka warns about advance payments."],
  },
  redFlags: ["Only accepts bank transfer before delivery", "New account with fast follower growth", "Same number linked to 2 community reports"],
  positives: ["Active social pages", "Posts product photos regularly"],
  advice: ["Do not pay in advance.", "Ask for cash on delivery.", "Reverse-search the product photos.", "Keep every chat and receipt."],
  sources: [
    { title: "Facebook buyer group warning", url: "https://facebook.com" },
    { title: "r/srilanka thread", url: "https://reddit.com" },
    { title: "TikTok comments", url: "https://tiktok.com" },
  ],
};

export const wallReports = [
  {
    id: 1,
    type: "online_shop",
    title: "Paid for a skincare set, shop blocked me",
    summary: "Bank slip and chat screenshots show a Rs. 7,500 transfer on 12 Nov, followed by the buyer being blocked on WhatsApp.",
    platform: "Facebook",
    who: "Beauty Life Shop · 077 123 4567",
    date: "14 Nov 2026",
    confidence: 93,
    upvotes: 41,
    evidenceNotes: [
      "Redacted bank transfer receipt showing Rs. 7,500 sent on 12 Nov 2026.",
      "WhatsApp chat export showing order confirmation followed by blocked status.",
      "Phone number 077 123 4567 matched 1 prior community submission.",
    ],
  },
  {
    id: 2,
    type: "sms",
    title: "Fake Dialog reward SMS",
    summary: "SMS from sender ID DIALOG-OFFER asks the user to open a link to claim a Rs. 10,000 reward.",
    platform: null,
    who: "d1alog-offers.xyz",
    date: "20 Nov 2026",
    confidence: 88,
    upvotes: 27,
    evidenceNotes: [
      "SMS screenshot containing impersonated sender ID DIALOG-OFFER.",
      "Embedded domain d1alog-offers.xyz uses digit substitution ('1' for 'i').",
    ],
  },
  {
    id: 3,
    type: "call",
    title: "Caller claims to be from Sampath Bank",
    summary: "Caller said the card was blocked and asked for the OTP. The number has been reported three times.",
    platform: null,
    who: "070 555 0192",
    date: "22 Nov 2026",
    confidence: 81,
    upvotes: 19,
    evidenceNotes: [
      "Three independent caller reports referencing 070 555 0192.",
      "Call logs and reported script requesting 6-digit SMS OTP.",
    ],
  },
  {
    id: 4,
    type: "link",
    title: "Courier fee phishing page",
    summary: "Page imitating Sri Lanka Post asks for card details to release a parcel.",
    platform: null,
    who: "slpost-parcel-fee.top",
    date: "24 Nov 2026",
    confidence: 90,
    upvotes: 33,
    evidenceNotes: [
      "Captured checkout screen cloning Sri Lanka Post branding.",
      "Form collects full card number, expiry, and CVV for a fake Rs. 180 fee.",
    ],
  },
];

export const scamTypeLabel = { call: "Call", sms: "SMS", link: "Link", online_shop: "Online shop" };
