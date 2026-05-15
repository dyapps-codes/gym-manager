SELECT COUNT(*)::int AS total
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
