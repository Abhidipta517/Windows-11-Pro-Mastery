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
  vpnService: "https://protonvpn.com/",

  // 3. Beginner Cybersecurity Course (Coursera / TryHackMe / Udemy)
  // PASTE YOUR AFFILIATE LINK HERE
  cyberCourse: "https://tryhackme.com/",

  // 4. USB Hardware Security Key (YubiKey 5C NFC / Amazon Affiliate)
  // PASTE YOUR AFFILIATE LINK HERE
  usbSecurityKey: "https://www.amazon.in/Yubico-Yubikey-Flash-Drive-Pack/dp/B08DHL1YDL?crid=2WXZIYBHRQTCY&dib=eyJ2IjoiMSJ9.buOlWBAgL7MU82puaYn69wTqQrUm5QJc3e0o7_EgfMFjStddwkHX7O4mEqvgXwvhXo4UrRHp-DVdK98RfE-wsxMlAaBEC8BdV52f7IkigDXbEA7w9U6fjntr38Ahh5oqyjvL7sNmZG8vc6VXUFgMQLf_hyhpr3ivmLYq-O1mrz7SaQxHxRIs3CIO7vFThfUhl7xgz5lwHmOsNaK1Ar76eyl6uoyWbUdz49aFA8aa6Q8.DLRqk7we2vQwjeKPbU-LkxytEcLIerGpjYWToJP5n1s&dib_tag=se&keywords=YubiKey+5C+NFC+Security+Key&qid=1796639849&sprefix=yubikey+5c+nfc+security+key%2Caps%2C352&sr=8-3&linkCode=ll2&tag=winshield-21&linkId=86443d4e6a25ac03d97738b869a9352c&ref_=as_li_ss_tl",

  // 5. External Backup SSD (Samsung T7 Shield / Crucial X9 / Amazon Affiliate)
  // PASTE YOUR AFFILIATE LINK HERE
  externalSsd: "https://www.amazon.in/Samsung-Portable-Seq-Read-Smartphone-Handheld/dp/B0HCZ1ZZM6?crid=1ABFQ1W2RY72D&dib=eyJ2IjoiMSJ9.HwVGHygRyZZnkO3aO5XlSVEt713aJ27aieOn6HCdcHJH_61JOCOAcHpUd8Su9HWxUGCb0N9v7Uz55aC0x0oCy32nV3lTcVlu3HB7JgLHzAP8C-UCMlL371bG8bxbyzQQwmUM0QDgT4zocyOP9pcHOlZLGQuSC3nCqmWracUUDbVv5MOi7VtsWWKfbFvPkbBGh2e7D2aw_h8kzCIvZ1G1PZMR2ak-3QioHUWQZFNUNZE.s4aPZ3igL97CnqZr0xgqYXNSegTQDN4-ZXYXAE4Eh_U&dib_tag=se&keywords=Samsung%2BT7%2BShield%2B1TB%2BSSD&qid=1796640017&sprefix=samsung%2Bt7%2Bshield%2B1tb%2Bssd%2Caps%2C308&sr=8-2-spons&aref=Ez6XuXV4nZ&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1&linkCode=ll2&tag=winshield-21&linkId=c8d4b0579593d6195eea5a21fca584fd&ref_=as_li_ss_tl",

  // 6. Windows Optimization & Security Book (Amazon Affiliate / Gumroad)
  // PASTE YOUR AFFILIATE LINK HERE
  windowsBook: "https://www.amazon.in/Mastering-Windows-Security-Hardening-environment/dp/1839216417?crid=3KAUBH4Z7WVST&dib=eyJ2IjoiMSJ9.iiCZ_m0SFZKzXAkrLJuQXMSGDw2_t8C67wopGbeVJ2tLa42yvrY2lsE_yg7hhOkx.pBM_BB0taJRt8SFKArxp7gsL9MLgTLm-A1rvwT5Ro6c&dib_tag=se&keywords=Windows+Security+%26+Hardening+Field+Guide&qid=1796640163&sprefix=windows+security+%26+hardening+field+guide%2Caps%2C317&sr=8-2&linkCode=ll2&tag=winshield-21&linkId=11b89abe87a01acabc06d288b230b686&ref_=as_li_ss_tl",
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
