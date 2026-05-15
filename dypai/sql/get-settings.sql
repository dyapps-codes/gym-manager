SELECT id, business_name, logo_url, contact_email, timezone, updated_at
FROM public.gym_settings
ORDER BY updated_at DESC
LIMIT 1
