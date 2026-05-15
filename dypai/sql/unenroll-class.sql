WITH del AS (
  DELETE FROM public.class_enrollments
  WHERE member_id = ${input.member_id}::uuid AND class_id = ${input.class_id}::uuid
  RETURNING class_id
),
bump AS (
  UPDATE public.classes c SET enrolled = GREATEST(0, c.enrolled - 1)
  WHERE c.id IN (SELECT class_id FROM del)
)
SELECT * FROM del
