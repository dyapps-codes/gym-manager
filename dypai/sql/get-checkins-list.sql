SELECT
  ci.id,
  ci.checked_in_at,
  m.id AS member_id,
  m.name,
  m.plan,
  m.status
FROM public.check_ins ci
JOIN public.members m ON m.id = ci.member_id
WHERE ci.checked_in_at::date = CURRENT_DATE
  AND m.deleted_at IS NULL
ORDER BY ci.checked_in_at DESC
LIMIT 200
