// Backend base URL. When unset, requests stay relative and use the Vite dev proxy.
const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/+$/, "");

export const VALIDATE_PROBLEM_ENDPOINT = `${BACKEND_URL}/api/validate-problem`;
export const REVIEW_ENDPOINT = `${BACKEND_URL}/api/review-approach`;
export const CODE_REVIEW_ENDPOINT = `${BACKEND_URL}/api/review-code`;
