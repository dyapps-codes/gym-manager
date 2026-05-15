SELECT
  m.id::text,
  m.name,
  m.plan,
  GREATEST(
    0,
    CEIL(EXTRACT(EPOCH FROM (m.membership_end_date::date - CURRENT_DATE)) / 86400)::int
  ) AS days_left
FROM public.members m
WHERE m.deleted_at IS NULL
  AND m.membership_end_date IS NOT NULL
  AND m.membership_end_date::date <= (CURRENT_DATE + interval '7 days')
  AND m.membership_end_date::date >= CURRENT_DATE
ORDER BY m.membership_end_date
LIMIT 30
