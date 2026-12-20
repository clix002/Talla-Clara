-- Snapshot only: Drizzle RC omits the table qualifier on both CHECK expressions.
-- The original constraints are equivalent. Keep their validation and avoid locking variants.
SELECT 1;
