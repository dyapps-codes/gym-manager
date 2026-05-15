UPDATE public.members SET deleted_at = now()
WHERE id = ${input.id}::uuid AND deleted_at IS NULL
RETURNING id
