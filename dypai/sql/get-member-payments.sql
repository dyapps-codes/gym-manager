SELECT id, amount, plan, months, payment_date, notes
FROM public.payments
WHERE member_id = ${input.member_id}::uuid
ORDER BY payment_date DESC
LIMIT 200
