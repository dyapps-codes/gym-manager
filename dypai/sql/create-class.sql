INSERT INTO public.classes (name, instructor, day, time, capacity, enrolled)
VALUES (
  ${input.name},
  ${input.instructor},
  ${input.day},
  ${input.time},
  COALESCE(${input.capacity}, 20),
  0
)
RETURNING *
