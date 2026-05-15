SELECT c.id, c.name, c.instructor, c.day, c.time, c.capacity, c.enrolled
FROM public.classes c
WHERE (
  ${input.search} IS NULL
  OR ${input.search}::text = ''
  OR c.name ILIKE '%' || ${input.search}::text || '%'
  OR c.instructor ILIKE '%' || ${input.search}::text || '%'
  OR c.day ILIKE '%' || ${input.search}::text || '%'
)
ORDER BY c.day, c.time
