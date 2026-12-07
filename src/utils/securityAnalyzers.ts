export function getSafeExternalUrl(url: string): string {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return '#';
  }
  if (!trimmed.startsWith('https://')) {
    return '#';
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname) {
      return '#';
    }
    return parsed.href;
  } catch {
    return '#';
  }
}

export function getSafeMailtoUrl(email: string): string {
  if (typeof email !== 'string') return '#';
  const trimmed = email.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return '#';
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(trimmed)) {
    return '#';
  }
  return `mailto:${trimmed}`;
}

export interface PasswordAnalysisResult {
  score: number; // 0 to 100
  strengthLabel: 'Very Weak' | 'Weak' | 'Fair' | 'Strong' | 'Very Strong';
  entropyBits: number;
  effectiveLength: number;
  charsetSize: number;
  crackTimes: {
    onlineThrottled: string;
    offlineSlowHash: string;
    offlineFastGpu: string;
  };
  checks: {
    id: string;
    label: string;
    passed: boolean;
  }[];
  warnings: string[];
  suggestions: string[];
}

const COMMON_PASSWORDS = new Set([
  'password',
  '123456',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty',
  'qwerty123',
  'admin',
  'admin123',
  'welcome',
  'letmein',
  'iloveyou',
  'monkey',
  'dragon',
  'passw0rd',
  'abc123',
  'football',
  'india123',
  'windows11',
  'changeme',
  'default',
  'master',
  'sunshine',
]);

const KEYBOARD_PATTERNS = [
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
  '1234567890',
  '0987654321',
  'abcdefghijklmnopqrstuvwxyz',
  'zyxwvutsrqponmlkjihgfedcba',
];

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 1) return 'Instant (< 1 second)';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  const days = hours / 24;
  if (days < 30) return `${Math.round(days)} days`;
  const months = days / 30.44;
  if (months < 12) return `${Math.round(months)} months`;
  const years = days / 365.25;
  if (years < 1000) return `${Math.round(years).toLocaleString()} years`;
  if (years < 1_000_000) return `${(years / 1000).toFixed(1)} thousand years`;
  if (years < 1_000_000_000) return `${(years / 1_000_000).toFixed(1)} million years`;
  if (years < 1_000_000_000_000) return `${(years / 1_000_000_000).toFixed(1)} billion years`;
  return 'Centuries+ (1T+ years)';
}

function hasKeyboardOrSequentialPattern(pwd: string): boolean {
  const lower = pwd.toLowerCase();
  for (const seq of KEYBOARD_PATTERNS) {
    for (let i = 0; i <= seq.length - 4; i++) {
      const sub = seq.slice(i, i + 4);
      if (lower.includes(sub)) return true;
    }
  }
  return false;
}

export function analyzePassword(password: string): PasswordAnalysisResult {
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigits = /[0-9]/.test(password);
  const hasSymbols = /[^a-zA-Z0-9]/.test(password);

  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasDigits) charsetSize += 10;
  if (hasSymbols) charsetSize += 33;

  const uniqueChars = new Set(password).size;
  const repetitionPenalty = password.length > 0 ? Math.min(1, (uniqueChars / password.length) * 1.15) : 0;

  let rawEntropy = charsetSize > 0 ? password.length * Math.log2(charsetSize) : 0;
  let adjustedEntropy = rawEntropy * (0.45 + 0.55 * repetitionPenalty);

  const warnings: string[] = [];
  const suggestions: string[] = [];

  const lower = password.toLowerCase();
  const normalizedLeet = lower
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's')
    .replace(/5/g, 's')
    .replace(/7/g, 't');

  const isCommon =
    COMMON_PASSWORDS.has(lower) ||
    COMMON_PASSWORDS.has(normalizedLeet) ||
    Array.from(COMMON_PASSWORDS).some((word) => word.length >= 6 && normalizedLeet.includes(word));

  if (isCommon) {
    adjustedEntropy = Math.min(adjustedEntropy, 16);
    warnings.push('Contains or closely resembles a widely leaked common password.');
  }

  const hasPattern = hasKeyboardOrSequentialPattern(password);
  if (hasPattern) {
    adjustedEntropy = Math.max(8, adjustedEntropy - 18);
    warnings.push('Contains predictable keyboard walks or sequential characters (e.g. 1234, qwerty).');
  }

  if (/(.)\1{2,}/.test(password)) {
    adjustedEntropy = Math.max(8, adjustedEntropy - 10);
    warnings.push('Repeated identical characters reduce effective randomness.');
  }

  if (/^(19|20)\d{2}/.test(password) || /(19|20)\d{2}$/.test(password)) {
    adjustedEntropy = Math.max(10, adjustedEntropy - 8);
    warnings.push('Includes a predictable 4-digit year pattern.');
  }

  const entropyBits = Math.max(0, Math.round(adjustedEntropy));

  // Crack time math based on average 50% search space (2^(entropy - 1))
  const avgGuesses = entropyBits > 0 ? Math.pow(2, Math.max(0, entropyBits - 1)) : 0;
  const crackTimes = {
    onlineThrottled: formatDuration(avgGuesses / 100), // 100 guesses/sec
    offlineSlowHash: formatDuration(avgGuesses / 10_000), // 10k guesses/sec (bcrypt/Argon2)
    offlineFastGpu: formatDuration(avgGuesses / 100_000_000_000), // 100B guesses/sec (GPU rig)
  };

  let score = Math.min(100, Math.round((entropyBits / 92) * 100));
  if (password.length === 0) score = 0;

  let strengthLabel: PasswordAnalysisResult['strengthLabel'] = 'Very Weak';
  if (score >= 85 && password.length >= 14) strengthLabel = 'Very Strong';
  else if (score >= 65 && password.length >= 12) strengthLabel = 'Strong';
  else if (score >= 45) strengthLabel = 'Fair';
  else if (score >= 22) strengthLabel = 'Weak';

  const checks = [
    { id: 'len', label: 'At least 12 characters', passed: password.length >= 12 },
    { id: 'upper-lower', label: 'Mixed uppercase & lowercase', passed: hasUpper && hasLower },
    { id: 'numbers', label: 'Includes numbers (0–9)', passed: hasDigits },
    { id: 'symbols', label: 'Includes special symbols (!@#...)', passed: hasSymbols },
    { id: 'patterns', label: 'Free of common words & sequences', passed: !isCommon && !hasPattern && password.length > 0 },
  ];

  if (password.length > 0) {
    if (password.length < 12) suggestions.push('Increase length to at least 12–16 characters (length matters most).');
    if (!hasUpper || !hasLower) suggestions.push('Mix both uppercase and lowercase letters.');
    if (!hasDigits) suggestions.push('Add unpredictable numbers outside of birth years.');
    if (!hasSymbols) suggestions.push('Add at least 1–2 special characters or use a 4-word random passphrase.');
    if (isCommon || hasPattern) suggestions.push('Avoid dictionary words, names, or keyboard runs like "qwerty" or "1234".');
    if (suggestions.length === 0) suggestions.push('Strong structure. Store it uniquely in a password manager and never reuse it.');
  }

  return {
    score,
    strengthLabel,
    entropyBits,
    effectiveLength: uniqueChars,
    charsetSize,
    crackTimes,
    checks,
    warnings,
    suggestions,
  };
}

export function generateStrongPassword(options: {
  length: number;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
}): string {
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nums = '23456789';
  const syms = '!@#$%^&*-_=+?';

  let pool = lower;
  const requiredChars: string[] = [];

  const getRandomInt = (max: number): number => {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  };

  requiredChars.push(lower[getRandomInt(lower.length)]);

  if (options.uppercase) {
    pool += upper;
    requiredChars.push(upper[getRandomInt(upper.length)]);
  }
  if (options.numbers) {
    pool += nums;
    requiredChars.push(nums[getRandomInt(nums.length)]);
  }
  if (options.symbols) {
    pool += syms;
    requiredChars.push(syms[getRandomInt(syms.length)]);
  }

  const chars: string[] = [...requiredChars];
  for (let i = requiredChars.length; i < options.length; i++) {
    chars.push(pool[getRandomInt(pool.length)]);
  }

  // Fisher-Yates shuffle using CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}

export interface PhishingFlag {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  detail: string;
}

export interface UrlAnalysisResult {
  valid: boolean;
  errorMessage?: string;
  normalizedUrl: string;
  riskRating: 'Low Risk' | 'Caution Recommended' | 'High Phishing Risk';
  riskScore: number; // 0 to 100
  anatomy: {
    protocol: string;
    hostname: string;
    rootDomain: string;
    subdomainCount: number;
    pathAndQuery: string;
  };
  flags: PhishingFlag[];
  recommendation: string;
}

const HIGH_RISK_TLDS = new Set([
  'xyz',
  'top',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'click',
  'zip',
  'mov',
  'loan',
  'buzz',
  'work',
  'icu',
  'support',
  'surf',
]);

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'rb.gy',
  'cutt.ly',
  'ow.ly',
  'goo.gl',
  'shorturl.at',
  'tiny.cc',
]);

const PROTECTED_BRANDS = [
  'google',
  'microsoft',
  'apple',
  'amazon',
  'paypal',
  'netflix',
  'whatsapp',
  'instagram',
  'facebook',
  'hdfcbank',
  'icicibank',
  'onlinesbi',
  'axisbank',
  'paytm',
  'phonepe',
  'outlook',
  'office365',
  'github',
  'dropbox',
  'linkedin',
];

const PHISHING_KEYWORDS = [
  'login',
  'signin',
  'verify',
  'verification',
  'kyc',
  'suspend',
  'suspended',
  'locked',
  'urgent',
  'otp',
  'update-account',
  'security-alert',
  'wallet',
  'refund',
  'claim',
  'webscr',
  'password',
  'confirm-identity',
];

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/5/g, 's')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w');
}

export function analyzeUrl(rawInput: string): UrlAnalysisResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      errorMessage: 'Paste a URL or web link above to run a local inspection.',
      normalizedUrl: '',
      riskRating: 'Low Risk',
      riskScore: 0,
      anatomy: { protocol: '-', hostname: '-', rootDomain: '-', subdomainCount: 0, pathAndQuery: '-' },
      flags: [],
      recommendation: '',
    };
  }

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      valid: false,
      errorMessage: 'This does not appear to be a valid web URL format. Check for missing characters or spaces.',
      normalizedUrl: trimmed,
      riskRating: 'Caution Recommended',
      riskScore: 50,
      anatomy: { protocol: '-', hostname: '-', rootDomain: '-', subdomainCount: 0, pathAndQuery: '-' },
      flags: [],
      recommendation: 'Avoid opening malformed links sent over SMS or messaging apps.',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    const schemeLabel = parsed.protocol.replace(':', '').toUpperCase();
    return {
      valid: true,
      normalizedUrl: parsed.href,
      riskRating: 'High Phishing Risk',
      riskScore: 100,
      anatomy: {
        protocol: schemeLabel || 'UNKNOWN',
        hostname: parsed.hostname || '(none)',
        rootDomain: parsed.hostname || '(none)',
        subdomainCount: 0,
        pathAndQuery: '(blocked non-web scheme)',
      },
      flags: [
        {
          id: 'dangerous-scheme',
          severity: 'high',
          title: `Unsafe non-web protocol ("${parsed.protocol}") detected`,
          detail:
            'Links starting with javascript:, data:, vbscript:, or file: are not standard web addresses and can execute scripts or decode hidden payloads if opened.',
        },
      ],
      recommendation:
        'Do NOT open or copy this string into a browser address bar. Only standard HTTPS web links should ever be trusted for login or payment pages.',
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const labels = hostname.split('.').filter(Boolean);
  const tld = labels.length > 0 ? labels[labels.length - 1] : '';
  const rootDomain = labels.length >= 2 ? `${labels[labels.length - 2]}.${tld}` : hostname;
  const subdomainCount = Math.max(0, labels.length - 2);
  const pathAndQuery = `${parsed.pathname}${parsed.search}${parsed.hash}` || '/';

  const flags: PhishingFlag[] = [];
  let riskScore = 0;

  // 1. Userinfo "@" masking
  if (parsed.username || parsed.password || trimmed.includes('@')) {
    const beforeAt = trimmed.split('@')[0];
    if (beforeAt.includes('http') || beforeAt.includes('.')) {
      riskScore += 45;
      flags.push({
        id: 'userinfo-at',
        severity: 'high',
        title: 'Deceptive "@" credential trick detected',
        detail: `Browsers ignore everything before the "@" symbol. This link actually connects to "${hostname}", not the text before "@".`,
      });
    }
  }

  // 2. Raw IP address
  const isIpv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
  const isIpv6 = hostname.startsWith('[') || hostname.includes(':');
  if (isIpv4 || isIpv6) {
    riskScore += 45;
    flags.push({
      id: 'raw-ip',
      severity: 'high',
      title: 'Uses raw IP address instead of a registered domain',
      detail: `Legitimate banks, couriers, and software vendors never ask you to log in at a bare IP address (${hostname}).`,
    });
  }

  // 3. HTTP unencrypted
  if (parsed.protocol === 'http:') {
    riskScore += 25;
    flags.push({
      id: 'insecure-http',
      severity: 'high',
      title: 'Unencrypted HTTP connection (no HTTPS)',
      detail: 'Traffic over plain HTTP is not encrypted and can be intercepted or tampered with on public Wi-Fi.',
    });
  } else if (!hasExplicitScheme) {
    flags.push({
      id: 'assumed-https',
      severity: 'info',
      title: 'No protocol included in pasted text',
      detail: 'Inspected assuming HTTPS. Always verify the padlock and exact address bar if opened.',
    });
  }

  // 4. Punycode / IDN Homograph
  if (hostname.includes('xn--') || /[^\x00-\x7F]/.test(trimmed)) {
    riskScore += 35;
    flags.push({
      id: 'homograph',
      severity: 'high',
      title: 'Internationalized / Punycode lookalike characters detected',
      detail: 'Attackers sometimes register lookalike foreign Unicode characters ("xn--") to mimic trusted brand names.',
    });
  }

  // 5. Excessive subdomains
  if (!isIpv4 && subdomainCount >= 3) {
    riskScore += 25;
    flags.push({
      id: 'excessive-subdomains',
      severity: 'medium',
      title: `Unusually deep subdomain chain (${subdomainCount} subdomains)`,
      detail: `Phishers prepend trusted brand words as subdomains (e.g. "login.bank.evil.com"), while the real owner is "${rootDomain}".`,
    });
  }

  // 6. URL Shortener
  if (URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(rootDomain)) {
    riskScore += 25;
    flags.push({
      id: 'shortener',
      severity: 'medium',
      title: 'URL shortener hides final destination',
      detail: `"${rootDomain}" redirects elsewhere. Unless you know the sender personally, expand shortened links before trusting them.`,
    });
  }

  // 7. High-risk TLD
  if (!isIpv4 && HIGH_RISK_TLDS.has(tld)) {
    riskScore += 22;
    flags.push({
      id: 'risky-tld',
      severity: 'medium',
      title: `High-abuse top-level domain (.${tld})`,
      detail: `The ".${tld}" extension is low-cost and heavily overrepresented in SMS phishing and fake KYC alerts.`,
    });
  }

  // 8. Brand lookalike / typosquatting check
  if (!isIpv4 && labels.length >= 2) {
    const sld = labels[labels.length - 2];
    const normalizedSld = normalizeHomoglyphs(sld);
    const fullHostJoined = labels.slice(0, -1).join('-');

    for (const brand of PROTECTED_BRANDS) {
      // Exact legitimate match check (e.g., microsoft.com)
      if (sld === brand && subdomainCount <= 1) continue;

      // Brand stuffed into hyphenated domain or subdomain while root is different
      if (
        (sld !== brand && (sld.includes(brand) || normalizedSld.includes(brand))) ||
        (subdomainCount >= 1 && fullHostJoined.includes(brand) && sld !== brand)
      ) {
        riskScore += 40;
        flags.push({
          id: `brand-impersonation-${brand}`,
          severity: 'high',
          title: `Possible "${brand}" brand impersonation`,
          detail: `The domain mentions "${brand}" inside "${hostname}", yet the registered root domain is "${rootDomain}".`,
        });
        break;
      }

      // Close Levenshtein typo (e.g., paypa1 -> paypal, micorsoft -> microsoft)
      const dist = levenshtein(normalizedSld, brand);
      if (brand.length >= 5 && dist > 0 && dist <= 1) {
        riskScore += 40;
        flags.push({
          id: `typosquat-${brand}`,
          severity: 'high',
          title: `Lookalike typosquatting of "${brand}"`,
          detail: `"${sld}" is one character away from "${brand}", a classic sign of a lookalike phishing domain.`,
        });
        break;
      }
    }
  }

  // 9. Suspicious urgency / credential keywords
  const fullLower = `${hostname}${pathAndQuery}`.toLowerCase();
  const matchedKeywords = PHISHING_KEYWORDS.filter((kw) => fullLower.includes(kw));
  if (matchedKeywords.length >= 2) {
    riskScore += 22;
    flags.push({
      id: 'phishing-keywords',
      severity: 'medium',
      title: 'Multiple credential or urgency keywords in URL',
      detail: `Found terms often used in scam lures (${matchedKeywords.slice(0, 4).join(', ')}). Verify via the official app instead.`,
    });
  } else if (matchedKeywords.length === 1 && riskScore > 0) {
    riskScore += 10;
    flags.push({
      id: 'phishing-keyword-single',
      severity: 'info',
      title: `Contains login/action keyword ("${matchedKeywords[0]}")`,
      detail: 'Normal on official portals, but risky when combined with unfamiliar domains.',
    });
  }

  // 10. Excessive length / obfuscation
  if (trimmed.length > 130 || (trimmed.match(/%[0-9a-fA-F]{2}/g) || []).length >= 6) {
    riskScore += 15;
    flags.push({
      id: 'obfuscation',
      severity: 'medium',
      title: 'Long or heavily encoded URL string',
      detail: 'Overly long or percent-encoded URLs can obscure tracking redirects or deceptive parameters.',
    });
  }

  riskScore = Math.min(100, riskScore);

  let riskRating: UrlAnalysisResult['riskRating'] = 'Low Risk';
  let recommendation =
    'No obvious structural phishing red flags detected locally. Still confirm the sender and domain spelling before entering any password or OTP.';

  if (riskScore >= 45 || flags.some((f) => f.severity === 'high')) {
    riskRating = 'High Phishing Risk';
    recommendation =
      'Do NOT click this link or enter passwords, banking details, or OTPs. Open your browser separately and type the official website address yourself.';
  } else if (riskScore >= 20 || flags.some((f) => f.severity === 'medium')) {
    riskRating = 'Caution Recommended';
    recommendation =
      'Proceed carefully. One or more suspicious patterns were detected—verify the true destination and sender through a trusted channel first.';
  }

  return {
    valid: true,
    normalizedUrl: parsed.href,
    riskRating,
    riskScore,
    anatomy: {
      protocol: parsed.protocol.replace(':', '').toUpperCase(),
      hostname,
      rootDomain,
      subdomainCount,
      pathAndQuery: pathAndQuery.length > 64 ? `${pathAndQuery.slice(0, 61)}...` : pathAndQuery,
    },
    flags,
    recommendation,
  };
}
