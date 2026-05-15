UPDATE public.classes SET
  name = ${input.name},
  instructor = ${input.instructor},
  day = ${input.day},
  time = ${input.time},
  capacity = COALESCE(${input.capacity}, capacity)
WHERE id = ${input.id}::uuid
RETURNING *
