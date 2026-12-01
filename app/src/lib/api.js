// The backend that saves results, emails and payments. The quiz itself never waits for it.
export const API = (import.meta.env.PUBLIC_API || 'https://soulbox-backend-new.vercel.app/api').replace(/\/$/, '');
