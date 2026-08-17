// src/environments/environment.ts
// Reemplaza los valores con los de tu proyecto de Supabase
// Settings -> API -> Project URL y anon/public key

/*export const environment = {
  production: false,
  supabase: {
    url: 'https://afklfuovpizdfcctppgy.supabase.co',
    anonKey: 'sb_publishable_6EgHSjupuLLMU9w3mg3Czw_1ppUs4sR'
  }
};*/

// src/environments/environment.ts
export const environment = {
  production: false,
  supabase: {
    url:     'https://afklfuovpizdfcctppgy.supabase.co',
    anonKey: 'sb_publishable_6EgHSjupuLLMU9w3mg3Czw_1ppUs4sR'
  }
  // Nota: el envío de correos (Resend) se hace desde la Edge Function de Supabase
  // (supabase/functions/send-appointment-email), donde la API key vive segura
  // como variable de entorno del lado del servidor, NO aquí en el frontend.
};