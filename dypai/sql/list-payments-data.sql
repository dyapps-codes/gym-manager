SELECT
  p.id,
  p.amount,
  p.plan,
  p.months,
  p.payment_date,
  p.notes,
  p.member_id,
  m.name AS member_name
FROM public.payments p
JOIN public.members m ON m.id = p.member_id
WHERE m.deleted_at IS NULL
  AND (
    ${input.search} IS NULL
    OR ${input.search}::text = ''
    OR m.name ILIKE '%' || ${input.search}::text || '%'
    OR m.email ILIKE '%' || ${input.search}::text || '%'
  )
  AND (
    ${input.plan} IS NULL
    OR ${input.plan}::text = ''
    OR p.plan = ${input.plan}::text
  )
ORDER BY p.payment_date DESC
LIMIT GREATEST(COALESCE(${input.limit}, 20), 1)
OFFSET GREATEST(COALESCE(${input.offset}, 0), 0)
