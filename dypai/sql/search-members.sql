SELECT m.id, m.name, m.plan, m.status, m.email
FROM public.members m
WHERE m.deleted_at IS NULL
  AND m.status = 'active'
  AND length(trim(${input.q}::text)) >= 1
  AND (
    m.name ILIKE '%' || ${input.q}::text || '%'
    OR m.email ILIKE '%' || ${input.q}::text || '%'
  )
ORDER BY m.name
LIMIT 15
