WITH u AS (
  UPDATE public.gym_settings SET
    business_name = COALESCE(${input.business_name}, business_name),
    logo_url = COALESCE(${input.logo_url}, logo_url),
    contact_email = COALESCE(${input.contact_email}, contact_email),
    timezone = COALESCE(${input.timezone}, timezone),
    updated_at = now()
  WHERE id = (SELECT id FROM public.gym_settings ORDER BY updated_at DESC LIMIT 1)
  RETURNING *
),
i AS (
  INSERT INTO public.gym_settings (business_name, logo_url, contact_email, timezone)
  SELECT
    COALESCE(${input.business_name}, 'GymPro'),
    COALESCE(${input.logo_url}, ''),
    COALESCE(${input.contact_email}, ''),
    COALESCE(${input.timezone}, 'UTC')
  WHERE NOT EXISTS (SELECT 1 FROM public.gym_settings LIMIT 1)
  RETURNING *
)
SELECT * FROM u
UNION ALL
SELECT * FROM i
