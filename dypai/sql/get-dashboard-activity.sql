SELECT * FROM (
  SELECT
    p.id::text AS id,
    'Payment received' AS title,
    m.name || ' — ' || p.plan AS description,
    p.payment_date::text AS time,
    'success'::text AS status
  FROM public.payments p
  JOIN public.members m ON m.id = p.member_id
  WHERE m.deleted_at IS NULL
  UNION ALL
  SELECT
    ci.id::text AS id,
    'Member check-in' AS title,
    m.name || ' checked in' AS description,
    ci.checked_in_at::text AS time,
    'default'::text AS status
  FROM public.check_ins ci
  JOIN public.members m ON m.id = ci.member_id
  WHERE m.deleted_at IS NULL
) u
ORDER BY u.time DESC NULLS LAST
LIMIT 12
