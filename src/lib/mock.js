// Placeholder data so the UI renders without a backend. Replace with TanStack Query hooks.
export const stats = { totalScans: 128450, totalScamsDetected: 21908, totalVerifiedReports: 3412 };

export function mockScanForUrl(rawUrl, lang = "en") {
  const normalized = rawUrl.trim().toLowerCase();
  const si = lang === "si";

  if (normalized.includes("daraz.lk") || normalized.includes("combank.lk") || normalized.includes("sampath.lk")) {
    return {
      submittedUrl: rawUrl.trim(),
      verdict: "LEGIT",
      riskScore: 6,
      impersonatedBrand: null,
      officialOriginalUrl: null,
      reasons: si
        ? [
            "මෙය පිළිගත් නිල ශ්‍රී ලාංකික වෙබ් ඩොමේනයක් සමඟ ගැලපේ.",
            "දිගු ඩොමේන් ලියාපදිංචි ඉතිහාසයක් සහ වලංගු TLS සහතිකයක් ඇත.",
            "Google Safe Browsing හි phishing හෝ malware අනතුරු ඇඟවීම් නොමැත.",
          ]
        : [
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
      reasons: si
        ? [
            "මෑතකදී ලියාපදිංචි කළ ඩොමේනයක් වන අතර ආකර්ෂණීය ත්‍යාග වදන් භාවිතා කරයි.",
            "ප්‍රසිද්ධ වෙළඳ නාම සමානතාවය අඩු වුවත් SMS වංචා රටාවලට සමාන වේ.",
            "මෙම අඩවියේ OTP, ජාතික හැඳුනුම්පත් හෝ කාඩ්පත් තොරතුරු ඇතුළත් නොකරන්න.",
          ]
        : [
            "Recently registered promotional domain with aggressive reward wording.",
            "Low brand similarity score, but pattern matches common SMS lure pages.",
            "Do not enter OTPs, NIC numbers, or card details on this site.",
          ],
      signals: { domainAgeDays: 34, sslValid: true, safeBrowsingFlagged: false, typosquattingScore: 42 },
    };
  }

  return {
    submittedUrl: rawUrl.trim(),
    verdict: "SCAM",
    riskScore: 94,
    impersonatedBrand: si ? "කොමර්ෂල් බැංකුව (Commercial Bank)" : "Commercial Bank of Ceylon",
    officialOriginalUrl: "https://www.combank.lk",
    reasons: si
      ? [
          "මෙම ඩොමේනය combank.lk අනුකරණය කරමින් බැංකු පිවිසුම් තොරතුරු ඉල්ලා සිටී.",
          "ඩොමේනය ලියාපදිංචි කර ඇත්තේ දින 6කට පෙරය.",
          "Google Safe Browsing මගින් phishing වංචාවක් ලෙස සලකුණු කර ඇත.",
        ]
      : [
          "The domain imitates combank.lk and asks for banking credentials.",
          "The domain was registered 6 days ago.",
          "Flagged as phishing by Google Safe Browsing.",
        ],
    signals: { domainAgeDays: 6, sslValid: true, safeBrowsingFlagged: true, typosquattingScore: 91 },
  };
}

export const history = [
  { url: "combank-lk-verify.xyz", verdict: "SCAM", score: 94, time: "2 min ago", timeSi: "මිනි. 2කට පෙර" },
  { url: "www.daraz.lk/products", verdict: "LEGIT", score: 6, time: "7 min ago", timeSi: "මිනි. 7කට පෙර" },
  { url: "d1alog-offers.xyz", verdict: "SCAM", score: 89, time: "14 min ago", timeSi: "මිනි. 14කට පෙර" },
  { url: "free-data-gift.top", verdict: "SUSPICIOUS", score: 58, time: "21 min ago", timeSi: "මිනි. 21කට පෙර" },
  { url: "www.sampath.lk", verdict: "LEGIT", score: 3, time: "38 min ago", timeSi: "මිනි. 38කට පෙර" },
  { url: "slpost-parcel-fee.top", verdict: "SCAM", score: 91, time: "44 min ago", timeSi: "මිනි. 44කට පෙර" },
  { url: "www.dialog.lk/reload", verdict: "LEGIT", score: 4, time: "52 min ago", timeSi: "මිනි. 52කට පෙර" },
];

export function getShopReport(lang = "en") {
  if (lang === "si") {
    return {
      query: "Beauty Life Shop",
      trustScore: 28,
      riskLevel: "HIGH",
      internalReportCount: 4,
      internalSummary: "බැංකු හුවමාරු මගින් මුදල් ගෙවූ පසු ඇණවුම නොලැබුණු බව සාමාජිකයන් සිව්දෙනෙකු වාර්තා කර ඇත. වාර්තා දෙකක එකම දුරකථන අංකය සඳහන් වේ.",
      social: {
        TikTok: ["මෑත වීඩියෝවල comment කිහිපයක ඇණවුම් නොලැබුණු බව සඳහන් වේ.", "ගිණුම සාදා ඇත්තේ සති 5කට පෙරය."],
        Facebook: ["පිටුවේ reviews නොමැති අතර comments සඟවා ඇත.", "මෙම දුරකථන අංකය ගැන buyer කණ්ඩායමක අනතුරු ඇඟවීමක් ඇත."],
        Instagram: ["Stock භාණ්ඩ ඡායාරූප භාවිතා කර ඇත.", "පාරිභෝගික tagged සටහන් නොමැත."],
        Reddit: ["පූර්ව ගෙවීම් ගැන r/srilanka හි සටහනක් අනතුරු අඟවයි."],
      },
      redFlags: ["භාණ්ඩ ලැබීමට පෙර බැංකු තැන්පතු පමණක් ඉල්ලීම", "වේගයෙන් followers වැඩි වූ නව ගිණුමක්", "ප්‍රජා වාර්තා 2කට එකම අංකය සම්බන්ධ වීම"],
      positives: ["ක්‍රියාකාරී සමාජ මාධ්‍ය පිටු", "නිතිපතා භාණ්ඩ ඡායාරූප පළ කිරීම"],
      advice: ["කිසිවිටෙක පූර්ව ගෙවීම් නොකරන්න.", "Cash on delivery ඉල්ලා සිටින්න.", "භාණ්ඩ ඡායාරූප reverse-search කර බලන්න.", "සියලුම chat සහ රිසිට්පත් සුරැක තබා ගන්න."],
      sources: [
        { title: "Facebook buyer කණ්ඩායම් අනතුරු ඇඟවීම", url: "https://facebook.com" },
        { title: "r/srilanka සාකච්ඡාව", url: "https://reddit.com" },
        { title: "TikTok ප්‍රතිචාර", url: "https://tiktok.com" },
      ],
    };
  }

  return {
    query: "Beauty Life Shop",
    trustScore: 28,
    riskLevel: "HIGH",
    internalReportCount: 4,
    internalSummary: "Four members reported paying by bank transfer and never receiving the order. Two reports share the same phone number.",
    social: {
      TikTok: ["Several comments on recent videos say orders never arrived.", "Account created 5 weeks ago."],
      Facebook: ["Page has no reviews and hides comments.", "A buyer group warns about the same phone number."],
      Instagram: ["Profile uses stock product photos.", "No customer-tagged posts."],
      Reddit: ["One thread in r/srilanka warns about advance payments."],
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
}

export function getWallReports(lang = "en") {
  if (lang === "si") {
    return [
      {
        id: 1,
        type: "online_shop",
        title: "Skincare කට්ටලයට මුදල් ගෙවූ පසු වෙළඳසැල මාව block කළා",
        summary: "නොවැම්බර් 12 දින රු. 7,500ක් බැංකු ගිණුමට යැවූ රිසිට්පත සහ පසුව WhatsApp හරහා block කළ chat තිරපිටපත් සාක්ෂි ලෙස ඇත.",
        platform: "Facebook",
        who: "Beauty Life Shop · 077 123 4567",
        date: "2026 නොවැ. 14",
        confidence: 93,
        upvotes: 41,
        evidenceNotes: [
          "2026 නොවැම්බර් 12 දින රු. 7,500ක් යැවූ බවට සංස්කරණය කළ බැංකු රිසිට්පත.",
          "ඇණවුම තහවුරු කිරීමෙන් පසු WhatsApp හි block කළ බව පෙන්වන chat පිටපත.",
          "077 123 4567 අංකය පෙර ප්‍රජා වාර්තාවක් සමඟ ගැලපේ.",
        ],
      },
      {
        id: 2,
        type: "sms",
        title: "ව්‍යාජ Dialog ත්‍යාග කෙටි පණිවිඩය",
        summary: "DIALOG-OFFER නමින් ආ SMS පණිවිඩයක රු. 10,000ක ත්‍යාගයක් ලබා ගැනීමට සබැඳියක් විවෘත කරන ලෙස ඉල්ලයි.",
        platform: null,
        who: "d1alog-offers.xyz",
        date: "2026 නොවැ. 20",
        confidence: 88,
        upvotes: 27,
        evidenceNotes: [
          "DIALOG-OFFER ලෙස ව්‍යාජව පෙනී සිටින SMS තිරපිටපත.",
          "d1alog-offers.xyz හි 'i' වෙනුවට '1' ඉලක්කම යොදා ඇත.",
        ],
      },
      {
        id: 3,
        type: "call",
        title: "සම්පත් බැංකුවෙන් බව පවසමින් ඇමතුමක්",
        summary: "කාඩ්පත අවහිර වී ඇති බව පවසා OTP අංකය ඉල්ලා සිටියේය. මෙම අංකය තුන් වතාවක් වාර්තා වී ඇත.",
        platform: null,
        who: "070 555 0192",
        date: "2026 නොවැ. 22",
        confidence: 81,
        upvotes: 19,
        evidenceNotes: [
          "070 555 0192 අංකය පිළිබඳ ස්වාධීන වාර්තා තුනක්.",
          "ඉලක්කම් 6ක SMS OTP අංකය ඉල්ලා සිටි ඇමතුම් වාර්තා.",
        ],
      },
      {
        id: 4,
        type: "link",
        title: "තැපැල් ගාස්තු වංචා වෙබ් පිටුව",
        summary: "ශ්‍රී ලංකා තැපැල් දෙපාර්තමේන්තුව අනුකරණය කරමින් පාර්සලයක් නිදහස් කිරීමට කාඩ්පත් තොරතුරු ඉල්ලයි.",
        platform: null,
        who: "slpost-parcel-fee.top",
        date: "2026 නොවැ. 24",
        confidence: 90,
        upvotes: 33,
        evidenceNotes: [
          "ශ්‍රී ලංකා තැපැල් ලාංඡන අනුකරණය කළ ව්‍යාජ ගෙවීම් පිටුව.",
          "රු. 180ක ව්‍යාජ ගාස්තුවක් සඳහා සම්පූර්ණ කාඩ් අංකය හා CVV ඉල්ලයි.",
        ],
      },
    ];
  }

  return [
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
}

export const adminTrendByRange = {
  "7d": [
    { label: "Mon", labelSi: "සඳු", scans: 1820, scams: 312 },
    { label: "Tue", labelSi: "අඟ", scans: 2140, scams: 368 },
    { label: "Wed", labelSi: "බදා", scans: 1950, scams: 295 },
    { label: "Thu", labelSi: "බ්‍රහ", scans: 2480, scams: 441 },
    { label: "Fri", labelSi: "සිකු", scans: 2790, scams: 512 },
    { label: "Sat", labelSi: "සෙන", scans: 2310, scams: 389 },
    { label: "Sun", labelSi: "ඉරි", scans: 2040, scams: 344 },
  ],
  "30d": [
    { label: "W1", labelSi: "ස.1", scans: 12400, scams: 2105 },
    { label: "W2", labelSi: "ස.2", scans: 14120, scams: 2490 },
    { label: "W3", labelSi: "ස.3", scans: 13850, scams: 2310 },
    { label: "W4", labelSi: "ස.4", scans: 15530, scams: 2661 },
  ],
  "90d": [
    { label: "Sep", labelSi: "සැප්", scans: 38200, scams: 6410 },
    { label: "Oct", labelSi: "ඔක්", scans: 44150, scams: 7520 },
    { label: "Nov", labelSi: "නොවැ", scans: 55900, scams: 9566 },
  ],
};

export function getAdminQueue(lang = "en") {
  const si = lang === "si";
  return [
    {
      id: "R-1042",
      type: "link",
      title: si ? "ව්‍යාජ BOC මුරපද යළි සැකසීමේ පිටුව" : "Fake BOC password reset page",
      target: "boc-online-lk-reset.xyz",
      reporter: "@kasun_d",
      submittedAt: si ? "මිනි. 12කට පෙර" : "12m ago",
      confidence: 96,
      status: "pending",
      redacted: true,
      evidence: si
        ? ["ව්‍යාජ බැංකු පිවිසුම් තිරපිටපතක් අමුණා ඇත.", "ඩොමේනය දින 2කට පෙර ලියාපදිංචි කර ඇත."]
        : ["Screenshot of cloned bank login portal attached.", "Domain registered 2 days ago via privacy proxy."],
    },
    {
      id: "R-1041",
      type: "online_shop",
      title: si ? "TikTok ඔරලෝසු වෙළඳසැලක් ඇණවුම එවා නැත" : "TikTok watch seller ghosted after transfer",
      target: "Luxe Wrist LK · 076 441 8820",
      reporter: "@sanduni_m",
      submittedAt: si ? "මිනි. 34කට පෙර" : "34m ago",
      confidence: 87,
      status: "pending",
      redacted: true,
      evidence: si
        ? ["රු. 11,200ක බැංකු රිසිට්පත (ගිණුම් අංකය සඟවා ඇත).", "WhatsApp පණිවිඩ වලින් පසු අවහිර කර ඇත."]
        : ["Bank transfer slip for Rs. 11,200 (account digits masked).", "WhatsApp chat export showing block after payment."],
    },
    {
      id: "R-1040",
      type: "sms",
      title: si ? "ව්‍යාජ Mobitel දිනුම් ඇදීමේ SMS" : "Fake Mobitel cashback SMS lure",
      target: "MOBI-PRIZE · mobitel-win.top",
      reporter: "@nuwan_94",
      submittedAt: si ? "පැය 1කට පෙර" : "1h ago",
      confidence: 92,
      status: "pending",
      redacted: true,
      evidence: si
        ? ["රු. 25,000ක ත්‍යාගයක් පෙන්වන SMS තිරපිටපත.", "mobitel-win.top වෙබ් අඩවිය කාඩ් තොරතුරු ඉල්ලයි."]
        : ["SMS screenshot claiming Rs. 25,000 cash prize.", "Linked URL mobitel-win.top collects card details."],
    },
    {
      id: "R-1039",
      type: "call",
      title: si ? "ව්‍යාජ HNB ආරක්ෂක අංශ ඇමතුම" : "Caller impersonated HNB fraud desk",
      target: "071 882 3104",
      reporter: "@dilshan_p",
      submittedAt: si ? "පැය 3කට පෙර" : "3h ago",
      confidence: 64,
      status: "pending",
      redacted: true,
      evidence: si
        ? ["පරිශීලක විස්තරය පමණි; තිරපිටපත් අමුණා නැත."]
        : ["Text report only; no call log or screenshot attached."],
    },
    {
      id: "R-1038",
      type: "online_shop",
      title: si ? "Beauty Life Shop පූර්ව ගෙවීම් වංචාව" : "Beauty Life Shop advance payment scam",
      target: "Beauty Life Shop · 077 123 4567",
      reporter: "@thilini_r",
      submittedAt: si ? "පැය 5කට පෙර" : "5h ago",
      confidence: 93,
      status: "approved",
      redacted: true,
      evidence: si
        ? ["බැංකු රිසිට්පත සහ WhatsApp චැට් පිටපත් තහවුරු කරන ලදී."]
        : ["Verified bank slip and WhatsApp chat screenshots."],
    },
    {
      id: "R-1037",
      type: "link",
      title: si ? "ව්‍යාජ සබැඳි පැමිණිල්ල (සාක්ෂි නැත)" : "Unverified dispute against daraz.lk",
      target: "www.daraz.lk",
      reporter: "@anon_user",
      submittedAt: si ? "දින 1කට පෙර" : "1d ago",
      confidence: 18,
      status: "rejected",
      redacted: true,
      evidence: si
        ? ["නිල ඩොමේනය සමඟ ගැලපෙන අතර වංචා සාක්ෂි නොමැත."]
        : ["Matches official domain with zero phishing or fraud evidence."],
    },
  ];
}

export const initialBrands = [
  { id: "combank", name: "Commercial Bank", domain: "combank.lk", category: "Banking", caught30d: 412, active: true },
  { id: "dialog", name: "Dialog Axiata", domain: "dialog.lk", category: "Telco", caught30d: 328, active: true },
  { id: "sampath", name: "Sampath Bank", domain: "sampath.lk", category: "Banking", caught30d: 265, active: true },
  { id: "slpost", name: "Sri Lanka Post", domain: "slpost.gov.lk", category: "Logistics", caught30d: 194, active: true },
  { id: "daraz", name: "Daraz Sri Lanka", domain: "daraz.lk", category: "E-commerce", caught30d: 147, active: true },
];

export function getInitialAuditLog(lang = "en") {
  const si = lang === "si";
  return [
    {
      id: "A-1",
      actor: "admin@sherlockeye.lk",
      action: si ? "R-1038 (Beauty Life Shop) අනුමත කර වංචා පුවරුවට එක් කළා" : "Approved R-1038 (Beauty Life Shop) to Scam Wall",
      time: si ? "පැය 4කට පෙර" : "4h ago",
    },
    {
      id: "A-2",
      actor: "ai-moderator",
      action: si ? "R-1037 ප්‍රතික්ෂේප කළා (නිල daraz.lk ඩොමේනය)" : "Auto-rejected R-1037 (matches official daraz.lk domain)",
      time: si ? "දින 1කට පෙර" : "1d ago",
    },
    {
      id: "A-3",
      actor: "admin@sherlockeye.lk",
      action: si ? "slpost.gov.lk සඳහා නව ව්‍යාජ ඩොමේන් නීතියක් එක් කළා" : "Added lookalike rule for slpost.gov.lk",
      time: si ? "දින 2කට පෙර" : "2d ago",
    },
  ];
}
