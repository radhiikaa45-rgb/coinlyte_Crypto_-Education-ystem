/**
 * COINLYTE — Central Editable Brand Configuration
 * --------------------------------------------------------------------------
 * Update the placeholder values below with your real details before
 * deploying to Hostinger or pushing to GitHub. No sensitive keys belong here.
 */

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export const SITE_CONFIG = {
  brandName: 'COINLYTE',
  tagline: 'Learn Crypto. Understand the Future.',
  subtitle: 'Making Cryptocurrency Fundamentals Simple, Smart and Accessible.',

  // Editable Founder & Channel Details (intentionally left as placeholders)
  founderName: '[Founder Name]',
  founderRole: 'Founder & YouTube Crypto Educator',
  founderBioNote:
    'Replace this placeholder with your real name, background, and creator story in src/data/siteConfig.ts.',

  // Replace with your real YouTube channel URL
  youtubeChannelUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
  youtubeHandleDisplay: '@YOUR_CHANNEL_HANDLE',
  isYoutubePlaceholder: true,

  // Replace with your real contact email
  contactEmail: 'hello@your-domain.com',
  isEmailPlaceholder: true,

  // Editable response expectation text
  responseWindow: 'Typically replies within 2 business days',

  // Editable pricing label used until you publish official tuition
  defaultCoursePriceLabel: 'Price: TBA',

  // Editable social links — set isPlaceholder to false once you add real URLs
  socialLinks: [
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@YOUR_CHANNEL_HANDLE',
      url: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@YOUR_X_HANDLE',
      url: 'https://x.com/YOUR_X_HANDLE',
      isPlaceholder: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@YOUR_INSTAGRAM',
      url: 'https://instagram.com/YOUR_INSTAGRAM',
      isPlaceholder: true,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: 't.me/YOUR_COMMUNITY',
      url: 'https://t.me/YOUR_COMMUNITY',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/company/YOUR_PAGE',
      url: 'https://linkedin.com/company/YOUR_PAGE',
      isPlaceholder: true,
    },
  ] as SocialLinkItem[],

  // Required legal disclaimer (exact copy)
  footerDisclaimer:
    'COINLYTE provides educational content only and does not offer personalized financial or investment advice.',

  // Editable studio image caption for About section
  aboutStudioCaption:
    'Studio visual placeholder — replace with your own photo in src/data/content.ts',
} as const;
