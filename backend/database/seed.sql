-- Complete, repeatable development catalog for Enviroon.
-- Existing records with matching slugs are updated; coupons and FAQs are not duplicated.

-- Remove records created by the earlier minimal seed that were replaced by the complete catalog.
DELETE FROM stores WHERE slug IN ('nike-sustainable', 'allbirds');

INSERT INTO categories (name, slug, description, icon, color, sort_order, is_active) VALUES
('Electronics & Tech', 'electronics-tech', 'Energy-efficient hardware, refurbished devices, and eco-friendly accessories.', 'laptop', '#2563eb', 10, 1),
('Sports & Outdoors', 'sports-outdoors', 'Performance apparel, outdoor equipment, bicycles, and lower-impact adventure gear.', 'bike', '#059669', 20, 1),
('Fashion & Apparel', 'fashion-apparel', 'Ethical clothing, organic textiles, responsible footwear, and circular fashion.', 'shirt', '#e11d48', 30, 1),
('Eco Ecommerce', 'eco-ecommerce', 'Marketplaces and everyday products with practical sustainability programs.', 'shopping-bag', '#d97706', 40, 1),
('Health & Beauty', 'health-beauty', 'Beauty, wellness, personal care, and cruelty-conscious product offers.', 'heart-pulse', '#9333ea', 50, 1),
('Travel & Leisure', 'travel-leisure', 'Travel bookings, accommodation, experiences, and lower-impact leisure options.', 'plane', '#0284c7', 60, 1),
('Home & Living', 'home-living', 'Efficient appliances, home essentials, furnishings, and greener household products.', 'home', '#65a30d', 70, 1),
('Gifts & Novelties', 'gifts-novelties', 'Thoughtful gifts, specialty products, and memorable sustainable finds.', 'sparkles', '#c026d3', 80, 1)
ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), icon=VALUES(icon), color=VALUES(color), sort_order=VALUES(sort_order), is_active=VALUES(is_active);

INSERT INTO stores (
  name, slug, short_description, description, website_url, affiliate_url, logo_url,
  established_year, headquarters, payment_methods, rating, review_count,
  trees_planted, trees_per_order, verification_frequency, verification_note,
  about_updated_at, meta_title, meta_description, is_featured, is_active
) VALUES
('Amazon', 'amazon', 'Browse broad everyday selections and verified Amazon promotions while supporting tree planting.', '<h2>About Amazon offers</h2><p>Amazon is a global marketplace spanning electronics, home products, fashion, books, and everyday essentials. Enviroon maintains selected promotional opportunities and directs eligible referral revenue toward reforestation.</p><h3>Shopping through Enviroon</h3><p>Use an active offer, complete a qualifying order, and the resulting commission helps fund native trees at no additional cost to the shopper.</p>', 'https://www.amazon.com', 'https://www.amazon.com', 'https://enviroon.vercel.app/images/amazon_logo.svg', 1994, 'Washington, United States', JSON_ARRAY('visa','mastercard','amex','paypal','apple-pay'), 4.80, 2840, 18640, 10, 'Verified daily', 'Offers reviewed by the Enviroon coupon team', CURDATE(), 'Amazon Coupons and Promo Codes', 'Browse verified Amazon offers and help fund tree planting with qualifying purchases.', 1, 1),
('Walmart', 'walmart', 'Save across groceries, home products, electronics, and everyday essentials with active Walmart deals.', '<h2>About Walmart deals</h2><p>Walmart serves shoppers across home, grocery, technology, apparel, and daily essentials. Enviroon organizes current deal opportunities in one clear destination.</p><h3>Environmental impact</h3><p>Eligible purchases made through tracked links contribute to the Enviroon tree-funding program.</p>', 'https://www.walmart.com', 'https://www.walmart.com', 'https://enviroon.vercel.app/images/walmart_logo.png', 1962, 'Arkansas, United States', JSON_ARRAY('visa','mastercard','amex','paypal'), 4.70, 2310, 15420, 10, 'Verified daily', 'Codes and deals are checked against current terms', CURDATE(), 'Walmart Coupons and Deals', 'Find current Walmart deals for home, electronics, and everyday shopping.', 1, 1),
('Target', 'target', 'Find Target promotions for home, apparel, beauty, electronics, and household essentials.', '<h2>About Target promotions</h2><p>Target combines household essentials, style, beauty, technology, toys, and home products. Enviroon highlights useful offers and tracked shopping opportunities.</p><h3>Offer quality</h3><p>Coupon records are reviewed regularly and clearly marked as codes or automatic deals.</p>', 'https://www.target.com', 'https://www.target.com', 'https://enviroon.vercel.app/images/target_logo.svg', 1902, 'Minnesota, United States', JSON_ARRAY('visa','mastercard','amex','paypal','apple-pay'), 4.75, 1985, 13280, 10, 'Verified daily', 'Offer details reviewed for accuracy', CURDATE(), 'Target Coupons and Promo Codes', 'Shop verified Target promotions and support Enviroon reforestation projects.', 1, 1),
('Best Buy', 'best-buy', 'Shop electronics, trade-ins, appliances, and certified refurbished technology with active deals.', '<h2>About Best Buy offers</h2><p>Best Buy provides consumer electronics, appliances, computing, entertainment, and certified refurbished products. Trade-in and recycling programs can help extend product lifecycles.</p><h3>Technology savings</h3><p>Enviroon tracks selected offers across major technology and appliance categories.</p>', 'https://www.bestbuy.com', 'https://www.bestbuy.com', 'https://enviroon.vercel.app/images/best_buy_logo.svg', 1966, 'Minnesota, United States', JSON_ARRAY('visa','mastercard','amex','paypal'), 4.65, 1460, 10110, 10, 'Verified daily', 'Technology offers checked by the coupon team', CURDATE(), 'Best Buy Coupons and Electronics Deals', 'Discover Best Buy electronics, appliance, and refurbished product offers.', 1, 1),
('Expedia', 'expedia', 'Compare accommodation, flight, package, and activity promotions for upcoming trips.', '<h2>About Expedia savings</h2><p>Expedia provides tools for comparing flights, accommodation, packages, car rentals, and activities. Enviroon lists selected booking promotions and tracked opportunities.</p><h3>Booking considerations</h3><p>Travel offer availability can vary by destination, dates, and participating supplier.</p>', 'https://www.expedia.com', 'https://www.expedia.com', 'https://enviroon.vercel.app/images/expedia.svg', 1996, 'Washington, United States', JSON_ARRAY('visa','mastercard','amex','paypal'), 4.55, 1120, 8940, 10, 'Verified daily', 'Travel terms reviewed for dates and exclusions', CURDATE(), 'Expedia Coupons and Travel Deals', 'Browse Expedia hotel, flight, package, and activity promotions.', 1, 1),
('Nike', 'nike', 'Save on performance footwear, apparel, and selected lower-impact product collections.', '<h2>About Nike offers</h2><p>Nike creates athletic footwear, apparel, and equipment across running, training, football, basketball, and lifestyle categories.</p><h3>Materials and circularity</h3><p>Selected product collections incorporate recycled materials, and brand programs explore product reuse and material recovery.</p>', 'https://www.nike.com', 'https://www.nike.com', 'https://enviroon.vercel.app/images/neke_logo.svg', 1964, 'Oregon, United States', JSON_ARRAY('visa','mastercard','amex','paypal','apple-pay'), 4.90, 3240, 22150, 10, 'Verified daily', 'Sportswear promotions hand-checked by Enviroon', CURDATE(), 'Nike Coupons and Promo Codes', 'Find current Nike footwear and apparel promotions through Enviroon.', 1, 1),
('Ulta Beauty', 'ulta-beauty', 'Explore beauty, skincare, haircare, fragrance, and wellness promotions from Ulta Beauty.', '<h2>About Ulta Beauty offers</h2><p>Ulta Beauty brings together cosmetics, skincare, fragrance, haircare, tools, and salon services from a broad range of brands.</p><h3>Shopping smarter</h3><p>Enviroon tracks selected promotions and clearly displays minimum spends and expiry dates when provided.</p>', 'https://www.ulta.com', 'https://www.ulta.com', 'https://enviroon.vercel.app/images/ulta_beauty.png', 1990, 'Illinois, United States', JSON_ARRAY('visa','mastercard','amex','paypal','apple-pay'), 4.70, 1380, 9650, 10, 'Verified daily', 'Beauty offers checked for eligibility and expiry', CURDATE(), 'Ulta Beauty Coupons and Deals', 'Browse Ulta Beauty promotions for cosmetics, skincare, fragrance, and haircare.', 1, 1),
('Cloudflare', 'cloudflare', 'Discover selected Cloudflare plans and services for performance, security, and reliability.', '<h2>About Cloudflare</h2><p>Cloudflare provides web performance, network security, developer, and connectivity services for organizations and independent builders.</p><h3>Digital efficiency</h3><p>Enviroon records applicable plan promotions and service opportunities for eligible customers.</p>', 'https://www.cloudflare.com', 'https://www.cloudflare.com', 'https://enviroon.vercel.app/images/cloudflair.png', 2009, 'California, United States', JSON_ARRAY('visa','mastercard','amex'), 4.60, 640, 4830, 10, 'Verified weekly', 'Software plan details reviewed each week', CURDATE(), 'Cloudflare Offers and Plan Deals', 'Explore current Cloudflare performance, security, and developer service offers.', 0, 1),
('Hanky Panky', 'hanky-panky', 'Shop comfort-focused lingerie and apparel promotions from Hanky Panky.', '<h2>About Hanky Panky offers</h2><p>Hanky Panky creates lingerie and apparel with an emphasis on comfort, fit, and recognizable lace designs.</p><h3>Current promotions</h3><p>Enviroon maintains selected codes and automatic deals for eligible products and order values.</p>', 'https://www.hankypanky.com', 'https://www.hankypanky.com', 'https://enviroon.vercel.app/images/hanky_panky.svg', 1977, 'New York, United States', JSON_ARRAY('visa','mastercard','amex','paypal'), 4.55, 510, 3760, 10, 'Verified weekly', 'Fashion offers reviewed by the coupon team', CURDATE(), 'Hanky Panky Coupons and Deals', 'Find current Hanky Panky lingerie and apparel promotions.', 0, 1),
('Moozii', 'moozii', 'Browse distinctive lifestyle products and gift-friendly promotions available from Moozii.', '<h2>About Moozii offers</h2><p>Moozii features lifestyle and gift-oriented products designed for practical everyday use and memorable occasions.</p><h3>Finding the right deal</h3><p>Enviroon lists currently available codes and automatic offers with clear terms where supplied.</p>', 'https://moozii.com', 'https://moozii.com', 'https://enviroon.vercel.app/images/moozii.avif', 2020, 'United States', JSON_ARRAY('visa','mastercard','paypal'), 4.40, 280, 2190, 10, 'Verified weekly', 'Specialty offers reviewed each week', CURDATE(), 'Moozii Coupons and Promotions', 'Browse Moozii lifestyle and gift promotions through Enviroon.', 0, 1)
ON DUPLICATE KEY UPDATE
  name=VALUES(name), short_description=VALUES(short_description), description=VALUES(description),
  website_url=VALUES(website_url), affiliate_url=VALUES(affiliate_url), logo_url=VALUES(logo_url),
  established_year=VALUES(established_year), headquarters=VALUES(headquarters), payment_methods=VALUES(payment_methods),
  rating=VALUES(rating), review_count=VALUES(review_count), trees_planted=VALUES(trees_planted),
  trees_per_order=VALUES(trees_per_order), verification_frequency=VALUES(verification_frequency),
  verification_note=VALUES(verification_note), about_updated_at=VALUES(about_updated_at),
  meta_title=VALUES(meta_title), meta_description=VALUES(meta_description),
  is_featured=VALUES(is_featured), is_active=VALUES(is_active);

INSERT IGNORE INTO store_categories (store_id, category_id)
SELECT s.id, c.id
FROM stores s
JOIN categories c ON
  (s.slug='amazon' AND c.slug IN ('eco-ecommerce','electronics-tech','home-living','fashion-apparel')) OR
  (s.slug='walmart' AND c.slug IN ('eco-ecommerce','electronics-tech','home-living')) OR
  (s.slug='target' AND c.slug IN ('eco-ecommerce','home-living','fashion-apparel','health-beauty')) OR
  (s.slug='best-buy' AND c.slug IN ('electronics-tech','home-living')) OR
  (s.slug='expedia' AND c.slug='travel-leisure') OR
  (s.slug='nike' AND c.slug IN ('sports-outdoors','fashion-apparel')) OR
  (s.slug='ulta-beauty' AND c.slug='health-beauty') OR
  (s.slug='cloudflare' AND c.slug='electronics-tech') OR
  (s.slug='hanky-panky' AND c.slug='fashion-apparel') OR
  (s.slug='moozii' AND c.slug IN ('gifts-novelties','eco-ecommerce'));

INSERT INTO coupons (store_id, title, description, code, coupon_type, discount_value, minimum_spend, terms, starts_at, ends_at, status, is_featured)
SELECT s.id, offers.title, offers.description, offers.code, offers.coupon_type, offers.discount_value,
       offers.minimum_spend, offers.terms, NOW(), DATE_ADD(NOW(), INTERVAL offers.valid_days DAY), 'active', offers.is_featured
FROM stores s
JOIN (
  SELECT 'amazon' store_slug, 'Save 10% on selected eligible products' title, 'Receive a discount on participating products while the promotion remains available.' description, 'SAVE10' code, 'code' coupon_type, '10% Off' discount_value, 50.00 minimum_spend, 'Selected products and customers only. Exclusions may apply.' terms, 75 valid_days, 1 is_featured
  UNION ALL SELECT 'amazon','Free delivery on qualifying purchases','Qualifying purchases receive free standard delivery.','FREESHIP','code','Free Shipping',25.00,'Eligible products and delivery locations only.',90,0
  UNION ALL SELECT 'walmart','Save 15% on a qualifying order','Apply the promotion to eligible products meeting the order threshold.','WALMART15','code','15% Off',75.00,'Maximum discount and product exclusions may apply.',60,1
  UNION ALL SELECT 'walmart','Rollback savings on selected home essentials','Shop participating home products at automatically reduced prices.',NULL,'deal','Up to 25% Off',NULL,'Prices shown on participating product pages.',80,0
  UNION ALL SELECT 'target','Save 20% on selected home items','Receive an automatic discount on participating home products.','HOME20','code','20% Off',50.00,'Selected home categories only.',65,1
  UNION ALL SELECT 'target','Free standard shipping for qualifying orders','Get free standard shipping after reaching the required basket value.',NULL,'deal','Free Shipping',35.00,'Delivery exclusions and membership terms may apply.',90,0
  UNION ALL SELECT 'best-buy','Save 10% on selected accessories','Apply the code to participating technology accessories.','TECH10','code','10% Off',100.00,'Selected accessories only; brand exclusions apply.',45,1
  UNION ALL SELECT 'best-buy','Save on certified refurbished technology','Browse automatic reductions on eligible refurbished devices.',NULL,'deal','Up to 30% Off',NULL,'Availability varies by product and location.',70,0
  UNION ALL SELECT 'expedia','Save 12% on selected hotel bookings','Apply the offer to participating prepaid accommodation.','TRAVEL12','code','12% Off',200.00,'Participating properties and travel dates only.',55,1
  UNION ALL SELECT 'expedia','Package booking savings','Combine eligible travel products for an automatic package discount.',NULL,'deal','Up to 20% Off',NULL,'Savings vary by itinerary and supplier.',85,0
  UNION ALL SELECT 'nike','Save 20% on selected styles','Apply the code to eligible footwear and apparel.','MOVE20','code','20% Off',100.00,'Selected full-price and sale styles only.',60,1
  UNION ALL SELECT 'nike','Member delivery offer','Eligible members receive free standard delivery.',NULL,'deal','Free Shipping',NULL,'Account and delivery-location requirements apply.',90,0
  UNION ALL SELECT 'ulta-beauty','Save 15% on a qualifying beauty order','Apply the code to participating beauty and personal-care products.','BEAUTY15','code','15% Off',75.00,'Prestige brand and service exclusions may apply.',50,1
  UNION ALL SELECT 'ulta-beauty','Free gift with selected purchase','Receive an eligible gift when purchasing participating items.',NULL,'deal','Free Gift',NULL,'While supplies last; qualifying products only.',40,0
  UNION ALL SELECT 'cloudflare','Save on an eligible annual plan','Choose annual billing on participating services for plan savings.',NULL,'deal','Up to 20% Off',NULL,'Available to eligible plans and accounts.',120,1
  UNION ALL SELECT 'cloudflare','Developer service introductory offer','Eligible new customers receive introductory service value.','BUILD10','code','10% Off',NULL,'New eligible accounts only.',75,0
  UNION ALL SELECT 'hanky-panky','Save 15% on selected apparel','Apply the code to participating lingerie and apparel.','LACE15','code','15% Off',75.00,'Selected styles only.',55,1
  UNION ALL SELECT 'hanky-panky','Sale collection savings','Browse automatically reduced seasonal styles.',NULL,'deal','Up to 35% Off',NULL,'Final sale conditions may apply.',70,0
  UNION ALL SELECT 'moozii','Save 10% on a qualifying order','Apply the promotion to eligible lifestyle and gift products.','MOOZII10','code','10% Off',50.00,'Single use and product exclusions may apply.',65,1
  UNION ALL SELECT 'moozii','Free shipping threshold offer','Qualifying orders receive free standard delivery.',NULL,'deal','Free Shipping',75.00,'Eligible destinations only.',90,0
) offers ON offers.store_slug=s.slug
WHERE NOT EXISTS (SELECT 1 FROM coupons cp WHERE cp.store_id=s.id AND cp.title=offers.title);

INSERT INTO store_faqs (store_id, question, answer, sort_order, is_active)
SELECT s.id, faq.question, faq.answer, faq.sort_order, 1
FROM stores s
CROSS JOIN (
  SELECT 10 sort_order, 'Are prices higher when shopping through Enviroon?' question, 'No. Enviroon does not add a markup to the merchant price. Normal merchant pricing, availability, and terms still apply.' answer
  UNION ALL SELECT 20, 'How do I use a coupon from this page?', 'Choose an active coupon or deal, review its terms, and continue to the official merchant. Enter the code during checkout when a code is provided.'
  UNION ALL SELECT 30, 'How does my purchase help fund trees?', 'A qualifying tracked purchase may generate a referral commission. Enviroon uses eligible revenue to support verified tree-planting work.'
) faq
WHERE s.slug IN ('amazon','walmart','target','best-buy','expedia','nike','ulta-beauty','cloudflare','hanky-panky','moozii')
  AND NOT EXISTS (SELECT 1 FROM store_faqs existing WHERE existing.store_id=s.id AND existing.question=faq.question);
