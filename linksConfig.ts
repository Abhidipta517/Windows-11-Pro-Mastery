/**
 * ============================================================================
 * WINSHIELD TOOLS — MONETIZATION & LINK CONFIGURATION
 * ============================================================================
 * Update all your affiliate URLs, digital guide checkout links, and support
 * email in this single file. Save and redeploy — no coding required!
 *
 * Tip: Keep the quotes around each URL, e.g.:
 *      passwordManager: "https://your-affiliate-link.com/abc",
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandName: "WinShield Tools",
  contactEmail: "support@winshieldtools.example", // PASTE YOUR SUPPORT EMAIL HERE
  copyrightYear: "2026",
};

export const AFFILIATE_LINKS = {
  // 1. Password Manager (Bitwarden / 1Password / Proton Pass)
  // PASTE YOUR AFFILIATE LINK HERE
  passwordManager: "https://bitwarden.com/download/",

  // 2. VPN Service (Proton VPN / Mullvad / Surfshark)
  // PASTE YOUR AFFILIATE LINK HERE
  vpnService: "https://protonvpn.com/free-vpn",

  // 3. Beginner Cybersecurity Course (Coursera / TryHackMe / Udemy)
  // PASTE YOUR AFFILIATE LINK HERE
  cyberCourse: "https://tryhackme.com/path/outline/cybersecurity101",

  // 4. USB Hardware Security Key (YubiKey 5C NFC / Amazon Affiliate)
  // PASTE YOUR AFFILIATE LINK HERE
  usbSecurityKey: "https://www.amazon.in/dp/B08DHL1YDL?tag=winshield-21",

  // 5. External Backup SSD (Samsung T7 Shield / Crucial X9 / Amazon Affiliate)
  // PASTE YOUR AFFILIATE LINK HERE
  externalSsd: "https://www.amazon.in/dp/B0HCZ1ZZM6?tag=winshield-21",

  // 6. Windows Optimization & Security Book (Amazon Affiliate / Gumroad)
  // PASTE YOUR AFFILIATE LINK HERE
  windowsBook: "https://www.amazon.in/dp/1839216417?tag=winshield-21",
};

export const DIGITAL_GUIDE_LINKS = {
  // Guide 1: Windows 11 Ultimate Speed & Hardening Guide (₹149)
  // PASTE YOUR PAYMENT LINK HERE (Razorpay, Gumroad, Cosmofeed, Topmate, Stripe)
  win11HardeningGuide: "https://topmate.io/abhidipta_bagchi/2444858",

  // Guide 2: Beginner Cybersecurity & Home Lab Roadmap (₹199)
  // PASTE YOUR PAYMENT LINK HERE (Razorpay, Gumroad, Cosmofeed, Topmate, Stripe)
  cyberHomeLabRoadmap: "https://topmate.io/abhidipta_bagchi/2444897",

  // Guide 3: Everyday Online Safety Family Checklist (₹99)
  // PASTE YOUR PAYMENT LINK HERE (Razorpay, Gumroad, Cosmofeed, Topmate, Stripe)
  familySafetyChecklist: "https://topmate.io/abhidipta_bagchi/2444915",
};

export const AD_CONFIG = {
  // Set to true once you paste your Google AdSense script in index.html
  // and want to replace placeholder labels inside AdSlotBanner.tsx.
  adsenseEnabled: false,
  adsensePublisherId: "ca-pub-XXXXXXXXXXXXXXXX", // PASTE YOUR ADSENSE PUB ID HERE
};
