WITH ins AS (
  INSERT INTO public.class_enrollments (member_id, class_id)
  SELECT ${input.member_id}::uuid, ${input.class_id}::uuid
  WHERE NOT EXISTS (
    SELECT 1 FROM public.class_enrollments e
    WHERE e.member_id = ${input.member_id}::uuid AND e.class_id = ${input.class_id}::uuid
  )
  AND EXISTS (
    SELECT 1 FROM public.classes c
    WHERE c.id = ${input.class_id}::uuid AND c.enrolled < c.capacity
  )
  RETURNING id, member_id, class_id
),
bump AS (
  UPDATE public.classes c SET enrolled = c.enrolled + 1
  WHERE c.id = ${input.class_id}::uuid
    AND EXISTS (SELECT 1 FROM ins)
)
SELECT * FROM ins
