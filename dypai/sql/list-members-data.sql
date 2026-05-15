SELECT m.id, m.name, m.email, m.phone, m.plan, m.status, m.join_date
FROM public.members m
WHERE m.deleted_at IS NULL
  AND (
    ${input.search} IS NULL
    OR ${input.search}::text = ''
    OR m.name ILIKE '%' || ${input.search}::text || '%'
    OR m.email ILIKE '%' || ${input.search}::text || '%'
  )
ORDER BY m.created_at DESC
LIMIT GREATEST(COALESCE(${input.pageSize}, 10), 1)
OFFSET (GREATEST(COALESCE(${input.page}, 1), 1) - 1) * GREATEST(COALESCE(${input.pageSize}, 10), 1)
