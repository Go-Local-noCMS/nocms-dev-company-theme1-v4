export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  platform: "facebook" | "instagram" | "youtube" | "linkedin" | "x";
  href: string;
  label: string;
}

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Storage",
    href: "/storage-locations",
    children: [
      { label: "Find a Location", href: "/storage-locations", description: "Browse all our facilities" },
      { label: "Storage in Dallas", href: "/storage-dallas", description: "Dallas-area storage options" },
      { label: "Storage in Texas", href: "/storage-texas", description: "All Texas locations" },
      { label: "Size Guide", href: "/size-guide", description: "Find the right unit size" },
    ],
  },
  { label: "Reserve", href: "/reserve-online" },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blog & Tips", href: "/blog", description: "Moving tips, organization guides" },
      { label: "About Us", href: "/about", description: "Our story and mission" },
      { label: "FAQ", href: "/faq", description: "Common questions answered" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Storage",
    links: [
      { label: "Find a Location", href: "/storage-locations" },
      { label: "Unit Sizes", href: "/size-guide" },
      { label: "Reserve a Unit", href: "/reserve-online" },
      { label: "Pay Online", href: "/pay-online" },
      { label: "Rent Online", href: "/rent-online" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "Storage in Dallas", href: "/storage-dallas" },
      { label: "Storage in Texas", href: "/storage-texas" },
      { label: "All Locations", href: "/storage-locations" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog & Tips", href: "/blog" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { platform: "facebook", href: "#", label: "Follow us on Facebook" },
  { platform: "instagram", href: "#", label: "Follow us on Instagram" },
  { platform: "youtube", href: "#", label: "Subscribe on YouTube" },
];
