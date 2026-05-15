SELECT
  c.id,
  c.name,
  c.instructor,
  c.day,
  c.time,
  c.capacity,
  c.enrolled
FROM public.class_enrollments ce
JOIN public.classes c ON c.id = ce.class_id
WHERE ce.member_id = ${input.member_id}::uuid
ORDER BY c.day, c.time
