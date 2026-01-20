
-- Listing: active products ordered by creation date
CREATE INDEX IF NOT EXISTS idx_products_active_created
ON products (is_active, created_at DESC);

-- Listing: category filter + active + price sort
CREATE INDEX IF NOT EXISTS idx_products_category_active_price
ON products (category, is_active, price);
