const DEFAULT_SITE_URL = "https://example.com";
const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";
const DEFAULT_WHATSAPP_LINK = "https://wa.me/5491100000000";

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
export const FORMSPREE_ENDPOINT =
  import.meta.env.PUBLIC_FORMSPREE_ENDPOINT ?? DEFAULT_FORMSPREE_ENDPOINT;
export const WHATSAPP_LINK =
  import.meta.env.PUBLIC_WHATSAPP_LINK ?? DEFAULT_WHATSAPP_LINK;

