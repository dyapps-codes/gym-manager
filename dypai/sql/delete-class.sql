WITH removed AS (
  DELETE FROM public.class_enrollments WHERE class_id = ${input.id}::uuid
)
DELETE FROM public.classes WHERE id = ${input.id}::uuid
RETURNING *
