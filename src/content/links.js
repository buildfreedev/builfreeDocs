// The two addresses people click in the guide. Change them here and every
// button and link on the page updates.
//
// APP_URL = the address where customers open BuildFree and register.
export const APP_URL = "https://app.buildfree.dev";

export const REGISTER_URL = `${APP_URL}/auth/register`;
export const LOGIN_URL = `${APP_URL}/auth/login`;

// True until APP_URL is replaced with the real address
export const LINKS_ARE_PLACEHOLDERS = APP_URL.includes("YOUR-BUILDFREE-APP");
