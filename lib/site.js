// Central place for business details used across the site.
// Update here and every page (footer, contact page, schema markup) picks it up.
export const SITE_URL = "https://www.hmtherapeutics.co.uk";

export const ADDRESS = {
    name: "HM Therapeutics",
    street: "86 Darlington Street",
    town: "Wolverhampton",
    region: "West Midlands",
    postcode: "WV1 4EX",
    country: "UK",
};

export const ADDRESS_LINES = [
    ADDRESS.street,
    ADDRESS.town,
    ADDRESS.postcode,
];

export const MAPS_LINK =
    "https://www.google.com/maps/search/?api=1&query=H.M+Therapeutics+86+Darlington+St+Wolverhampton+WV1+4EX";

// Where each call-to-action points
export const CTA_LINKS = {
    consultation: "/contact#book-treatment",
    discovery: "/contact#discovery-call",
    contact: "/contact",
};

export const SERVICE_OPTIONS = [
    "Soft Tissue Therapy",
    "Nervous System Reset",
    "Manual Lymphatic Drainage",
    "Stretch Therapy",
];

export const NAV_LINKS = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Blog", path: "/blog" },
    { name: "FAQs", path: "/faqs" },
];
