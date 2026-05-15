SELECT COUNT(*)::int AS total
FROM public.members m
WHERE m.deleted_at IS NULL
  AND (
    ${input.search} IS NULL
    OR ${input.search}::text = ''
    OR m.name ILIKE '%' || ${input.search}::text || '%'
    OR m.email ILIKE '%' || ${input.search}::text || '%'
  )
