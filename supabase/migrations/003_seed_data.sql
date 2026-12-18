-- HANDCRAFTS Seed Data (Categories, Artisans, Products, Videos, Coupons, Banners, Demo Reviews)
-- Note: Sample products, artisan profiles, and demo reviews are clearly labeled as demonstration content.

-- 1. CATEGORIES (12 Required Categories)
INSERT INTO public.categories (id, name, slug, description, banner_image_url, image_url, display_order) VALUES
  ('11111111-1111-4111-8111-000000000001', 'Handmade Jewellery', 'handmade-jewellery', 'Hand-sculpted terracotta, raw brass, and semi-precious bead jewellery crafted in small batches.', '/images/cat-jewellery.png', '/images/cat-jewellery.png', 1),
  ('11111111-1111-4111-8111-000000000002', 'Crochet & Knitting', 'crochet-knitting', 'Heirloom cotton crochet throws, boho tops, and hand-knitted textures stitched with patience.', '/images/cat-crochet.png', '/images/cat-crochet.png', 2),
  ('11111111-1111-4111-8111-000000000003', 'Resin Art', 'resin-art', 'Pressed botanical trays, geode coasters, and luminous resin home accents cast by hand.', '/images/cat-resin.png', '/images/cat-resin.png', 3),
  ('11111111-1111-4111-8111-000000000004', 'Pottery & Ceramics', 'pottery-ceramics', 'Wheel-thrown stoneware mugs, fluted vases, and earthy glazed tableware.', '/images/cat-pottery.png', '/images/cat-pottery.png', 4),
  ('11111111-1111-4111-8111-000000000005', 'Macrame Products', 'macrame-products', 'Intricate unbleached cotton knots transformed into wall hangings, planters, and shelves.', '/images/cat-macrame.png', '/images/cat-macrame.png', 5),
  ('11111111-1111-4111-8111-000000000006', 'Home Decor', 'home-decor', 'Warm artisanal accents—brass lanterns, handloom cushions, and slow-crafted living objects.', '/images/cat-decor.png', '/images/cat-decor.png', 6),
  ('11111111-1111-4111-8111-000000000007', 'Wooden Crafts', 'wooden-crafts', 'Sustainably sourced rosewood, teak, and mango wood bowls, trays, and heirloom carvings.', '/images/cat-wood.png', '/images/cat-wood.png', 7),
  ('11111111-1111-4111-8111-000000000008', 'Paintings & Wall Art', 'paintings-wall-art', 'Original textured canvases, natural pigment botanicals, and folk-inspired wall art.', '/images/cat-paintings.png', '/images/cat-paintings.png', 8),
  ('11111111-1111-4111-8111-000000000009', 'Handmade Bags', 'handmade-bags', 'Handwoven jute totes, knotted macramé slings, and crochet everyday carriers.', '/images/cat-bags.png', '/images/cat-bags.png', 9),
  ('11111111-1111-4111-8111-000000000010', 'Candles', 'candles', 'Hand-poured soy and beeswax candles infused with Indian botanicals in reusable vessels.', '/images/cat-candles.png', '/images/cat-candles.png', 10),
  ('11111111-1111-4111-8111-000000000011', 'Personalised Gifts', 'personalised-gifts', 'Bespoke engraved keepsakes, monogrammed textiles, and curated gift hampers made to order.', '/images/cat-gifts.png', '/images/cat-gifts.png', 11),
  ('11111111-1111-4111-8111-000000000012', 'Festive Collections', 'festive-collections', 'Celebration urlis, hand-painted diyas, and seasonal gifting crafted for joyful gatherings.', '/images/cat-festive.png', '/images/cat-festive.png', 12)
ON CONFLICT (slug) DO NOTHING;

-- 2. ARTISANS (Demonstration Artisan Profiles)
INSERT INTO public.artisans (id, name, slug, speciality, location, bio, avatar_url, cover_image_url, years_experience, is_featured) VALUES
  ('22222222-2222-4222-8222-000000000001', 'Meera Deshmukh', 'meera-deshmukh', 'Wheel-Thrown Stoneware & Terracotta', 'Jaipur, Rajasthan', 'Demonstration Artisan Profile: Trained in traditional Rajasthani clay traditions, Meera shapes raw terracotta and speckled stoneware using lead-free mineral glazes.', '/images/artisan-1.png', '/images/story-workshop.png', 12, TRUE),
  ('22222222-2222-4222-8222-000000000002', 'Ananya Nair', 'ananya-nair', 'Macramé & Botanical Crochet', 'Kochi, Kerala', 'Demonstration Artisan Profile: Working with 100% recycled cotton cords and coastal fibres, Ananya knots architectural wall pieces and slow-stitched totes.', '/images/artisan-2.png', '/images/cat-macrame.png', 8, TRUE),
  ('22222222-2222-4222-8222-000000000003', 'Raghavendra Rao', 'raghavendra-rao', 'Hand-Carved Rosewood & Brass Inlay', 'Channapatna, Karnataka', 'Demonstration Artisan Profile: A third-generation woodworker carving sustainably felled mango wood and rosewood into tactile dining pieces.', '/images/artisan-3.png', '/images/cat-wood.png', 19, TRUE),
  ('22222222-2222-4222-8222-000000000004', 'Kavya Kulkarni', 'kavya-kulkarni', 'Botanical Resin & Handcrafted Jewellery', 'Pune, Maharashtra', 'Demonstration Artisan Profile: Kavya preserves monsoon wildflowers in crystal resin and pairs them with hand-beaten brass and terracotta ornaments.', '/images/artisan-4.png', '/images/cat-resin.png', 7, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 3. ARTISAN STORIES
INSERT INTO public.artisan_stories (id, artisan_id, title, story_excerpt, story_body, quote, media_url) VALUES
  ('33333333-3333-4333-8333-000000000001', '22222222-2222-4222-8222-000000000001', 'The Quiet Rhythm of the Morning Wheel', 'How Meera fires 40 stoneware pieces a week in a solar-assisted kiln in Jaipur.', 'Every vessel begins as wet river clay wedged by hand at dawn. After slow air-drying under damp linen, each piece is bisque-fired and dipped in ash and terracotta mineral glazes.', 'Clay remembers the pressure of your hands—if you rush, the rim speaks of haste.', '/images/artisan-1.png'),
  ('33333333-3333-4333-8333-000000000002', '22222222-2222-4222-8222-000000000002', 'Three Thousand Knots of Calm', 'Inside Ananya''s coastal studio where discarded textile yarns find second life.', 'Each macramé wall arch takes 14 to 22 hours of continuous square and half-hitch knotting on seasoned driftwood.', 'A knot is simply a pause held in cotton.', '/images/artisan-2.png'),
  ('33333333-3333-4333-8333-000000000003', '22222222-2222-4222-8222-000000000003', 'Wood Grain & Brass Threads', 'Preserving Karnataka''s inlay heritage for modern dining tables.', 'Using hand chisels and cold-pressed beeswax polish, Raghavendra finishes every serving platter without synthetic lacquers.', 'We follow the grain the tree already drew.', '/images/artisan-3.png'),
  ('33333333-3333-4333-8333-000000000004', '22222222-2222-4222-8222-000000000004', 'Pressed Monsoons in Amber & Clay', 'Foraging wildflowers and marrying them with raw hammered brass.', 'Kavya presses marigolds, Queen Anne''s lace, and eucalyptus leaves for three weeks before casting them in small-batch trays.', 'Nature is the first designer; I only frame the season.', '/images/artisan-4.png')
ON CONFLICT (id) DO NOTHING;

-- 4. PRODUCTS (Demonstration Products Across All 12 Categories)
INSERT INTO public.products (id, category_id, artisan_id, name, slug, subtitle, description, price_inr, discount_price_inr, materials, dimensions, care_instructions, stock_quantity, status, is_featured, is_bestseller, is_trending, is_new_arrival, is_personalisable, popularity_score, delivery_estimate) VALUES
  ('44444444-4444-4444-8444-000000000001', '11111111-1111-4111-8111-000000000001', '22222222-2222-4222-8222-000000000004', 'Surya Terracotta & Brass Necklace', 'surya-terracotta-brass-necklace', 'Hand-kilned clay beads with raw hammered brass pendant', 'Demonstration Product: Hand-rolled terracotta beads kiln-fired to a warm sienna hue and strung with a hand-beaten raw brass sun motif.', 1850, 1490, 'Natural Terracotta Clay, Unplated Brass, Cotton Cord', 'Length: 46 cm (adjustable cotton dori)', 'Keep dry; buff brass gently with dry cotton cloth.', 18, 'active', TRUE, TRUE, TRUE, FALSE, FALSE, 95, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000002', '11111111-1111-4111-8111-000000000001', '22222222-2222-4222-8222-000000000004', 'Chandrika Crescent Drop Earrings', 'chandrika-crescent-drop-earrings', 'Featherlight painted terracotta & brass drops', 'Demonstration Product: Hand-painted terracotta crescents sealed with organic beeswax and suspended from nickel-free brass hooks.', 980, 790, 'Fired Terracotta, Mineral Pigments, Nickel-Free Brass', 'Drop Length: 5.2 cm; Weight: 8g per earring', 'Store in cotton pouch away from moisture.', 26, 'active', FALSE, FALSE, TRUE, TRUE, FALSE, 82, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000003', '11111111-1111-4111-8111-000000000002', '22222222-2222-4222-8222-000000000002', 'Olive Meadow Hand-Crochet Throw', 'olive-meadow-crochet-throw', 'Heirloom combed-cotton textured sofa blanket', 'Demonstration Product: Stitched over 26 hours using 100% organic combed cotton yarn in olive moss and warm ivory stripes.', 3600, 3150, '100% Organic Combed Cotton Yarn', '130 cm x 180 cm', 'Gentle cold hand wash; dry flat in shade.', 9, 'active', TRUE, TRUE, FALSE, FALSE, TRUE, 91, '6-8 business days'),
  ('44444444-4444-4444-8444-000000000004', '11111111-1111-4111-8111-000000000002', '22222222-2222-4222-8222-000000000002', 'Daisy Bloom Crochet Shoulder Tote', 'daisy-bloom-crochet-tote', 'Granny-square botanical cotton carryall', 'Demonstration Product: Playful yet refined everyday shoulder tote constructed from hand-blocked sage and ivory daisy squares.', 1950, 1650, 'Mercerised Cotton Yarn, Cotton Lining', '36 cm x 34 cm; Strap drop: 26 cm', 'Spot clean or gentle hand wash.', 14, 'active', FALSE, TRUE, TRUE, TRUE, FALSE, 88, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000005', '11111111-1111-4111-8111-000000000003', '22222222-2222-4222-8222-000000000004', 'Vana Pressed Botanical Resin Tray', 'vana-pressed-botanical-resin-tray', 'Wildflower & 24k gold-leaf vanity or tea tray', 'Demonstration Product: Hand-poured UV-resistant crystal resin framing real pressed ferns, marigold petals, and delicate brass handles.', 2800, 2390, 'Art-Grade Epoxy Resin, Pressed Botanicals, Brass Handles', '32 cm x 20 cm x 2.5 cm', 'Wipe with damp microfiber cloth; avoid direct oven heat.', 12, 'active', TRUE, FALSE, TRUE, FALSE, TRUE, 87, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000006', '11111111-1111-4111-8111-000000000003', '22222222-2222-4222-8222-000000000004', 'Meadow Wildflower Coaster Quartet', 'meadow-wildflower-coaster-quartet', 'Set of 4 hand-cast botanical resin coasters', 'Demonstration Product: Four uniquely composed oval coasters featuring dried chamomile, eucalyptus, and gold leaf accents.', 1250, 990, 'Crystal Resin, Dried Wildflowers, Gold Foil', '11 cm x 9.5 cm each (Set of 4)', 'Wipe clean with soft dry cloth.', 30, 'active', FALSE, TRUE, FALSE, TRUE, FALSE, 84, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000007', '11111111-1111-4111-8111-000000000004', '22222222-2222-4222-8222-000000000001', 'Aarav Fluted Terracotta Vase', 'aarav-fluted-terracotta-vase', 'Wheel-thrown architectural vessel in raw clay', 'Demonstration Product: Sculptural ribbed stoneware-terracotta vase ideal for dried pampas, branches, or standalone shelf styling.', 2200, 1890, 'Jaipur River Clay, Lead-Free Matte Mineral Slip', 'Height: 26 cm; Diameter: 14 cm', 'Suitable for dried botanicals; use glass insert for fresh blooms.', 15, 'active', TRUE, TRUE, TRUE, FALSE, FALSE, 94, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000008', '11111111-1111-4111-8111-000000000004', '22222222-2222-4222-8222-000000000001', 'Speckled Dawn Ceramic Mug Pair', 'speckled-dawn-ceramic-mug-pair', 'Set of 2 artisan-glazed stoneware chai & coffee mugs', 'Demonstration Product: Ergonomically thrown mugs dipped in warm oatmeal and terracotta speckle glaze; dishwasher and microwave safe.', 1490, 1290, 'High-Fire Stoneware Clay, Food-Safe Ash Glaze', '280 ml capacity each; Height: 9.5 cm', 'Dishwasher safe; gentle hand wash preserves matte glaze.', 22, 'active', TRUE, TRUE, FALSE, TRUE, TRUE, 96, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000009', '11111111-1111-4111-8111-000000000005', '22222222-2222-4222-8222-000000000002', 'Aranya Arch Macrame Wall Hanging', 'aranya-arch-macrame-wall-hanging', 'Statement bohemian cotton tapestry on teak dowel', 'Demonstration Product: Symmetrical hand-knotted arch motif crafted from 4mm unbleached organic cotton cord on a seasoned teak rod.', 3200, 2750, '4mm Unbleached Cotton Cord, Seasoned Teak Dowel', 'Width: 55 cm; Drop Length: 78 cm', 'Comb fringes gently with wide-tooth wooden comb.', 11, 'active', TRUE, TRUE, TRUE, FALSE, FALSE, 93, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000010', '11111111-1111-4111-8111-000000000005', '22222222-2222-4222-8222-000000000002', 'Two-Tier Hanging Cotton Planter', 'two-tier-hanging-cotton-planter', 'Hand-knotted botanical pot cradle with wooden ring', 'Demonstration Product: Sturdy double-tier macramé plant hanger designed to elevate trailing indoor greens in sunlit corners.', 1150, 950, 'Recycled Braided Cotton Rope, Beechwood Ring', 'Total Length: 110 cm; Fits 12-18 cm pots', 'Spot clean with mild soap.', 25, 'active', FALSE, FALSE, TRUE, TRUE, FALSE, 79, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000011', '11111111-1111-4111-8111-000000000006', '22222222-2222-4222-8222-000000000003', 'Noor Perforated Brass Lantern', 'noor-perforated-brass-lantern', 'Hand-pierced antique brass shadow lamp', 'Demonstration Product: Intricately hand-chiseled brass lantern that casts delicate geometric shadows across warm walls at dusk.', 2450, 2100, 'Pure Moradabad Brass, Hand-Pierced Finish', 'Height: 24 cm; Diameter: 15 cm', 'Use with tea-light or LED pillar candle.', 13, 'active', TRUE, FALSE, TRUE, FALSE, FALSE, 86, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000012', '11111111-1111-4111-8111-000000000007', '22222222-2222-4222-8222-000000000003', 'Channapatna Scalloped Mango Wood Platter', 'channapatna-scalloped-mango-wood-platter', 'Hand-carved organic edge serving board', 'Demonstration Product: Sculpted from single-plank seasoned mango wood and sealed with cold-pressed coconut oil and beeswax.', 1790, 1490, 'Seasoned Mango Wood, Food-Safe Beeswax Finish', 'Diameter: 33 cm; Thickness: 2.2 cm', 'Hand wash only; re-oil monthly with food-grade oil.', 17, 'active', TRUE, TRUE, FALSE, TRUE, TRUE, 90, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000013', '11111111-1111-4111-8111-000000000008', '22222222-2222-4222-8222-000000000004', 'Terracotta Horizon Textured Canvas', 'terracotta-horizon-textured-canvas', 'Original hand-painted lime-plaster & ochre artwork', 'Demonstration Product: Tactile minimalist relief painting created with marble dust, natural earth pigments, and acrylic medium on stretched cotton canvas.', 4500, 3950, 'Cotton Canvas, Lime Plaster, Natural Earth Pigments', '60 cm x 75 cm (Gallery Wrapped)', 'Dust gently with dry feather duster; avoid damp walls.', 5, 'active', TRUE, FALSE, TRUE, TRUE, FALSE, 85, '7-10 business days'),
  ('44444444-4444-4444-8444-000000000014', '11111111-1111-4111-8111-000000000009', '22222222-2222-4222-8222-000000000002', 'Konkan Braided Jute & Cotton Tote', 'konkan-braided-jute-cotton-tote', 'Structured handwoven market bag with inner pocket', 'Demonstration Product: Loom-woven golden jute paired with hand-braided cotton handles for effortless market mornings and beach retreats.', 1650, 1390, 'Natural Jute, Unbleached Cotton Lining & Straps', '40 cm x 32 cm x 14 cm', 'Spot clean with damp cloth.', 19, 'active', FALSE, TRUE, TRUE, FALSE, TRUE, 89, '4-6 business days'),
  ('44444444-4444-4444-8444-000000000015', '11111111-1111-4111-8111-000000000010', '22222222-2222-4222-8222-000000000001', 'Sandalwood & Vetiver Ceramic Candle', 'sandalwood-vetiver-ceramic-candle', 'Hand-poured soy wax in reusable stoneware jar', 'Demonstration Product: Clean-burning soy and beeswax blend scented with Mysore sandalwood, khus vetiver, and cardamom oils.', 1190, 990, '100% Soy & Beeswax, Cotton Wick, Stoneware Vessel', '220g Net Wax; 45+ hours burn time', 'Trim wick to 5mm before each lighting.', 34, 'active', TRUE, TRUE, TRUE, TRUE, TRUE, 97, '3-5 business days'),
  ('44444444-4444-4444-8444-000000000016', '11111111-1111-4111-8111-000000000011', '22222222-2222-4222-8222-000000000001', 'Atelier Heirloom Gift Hamper', 'atelier-heirloom-gift-hamper', 'Curated mug, botanical candle & handwritten wax-sealed card', 'Demonstration Product: Thoughtfully boxed in handmade cotton-rag paper with a stoneware mug, sandalwood candle, and personalised calligraphy note.', 2990, 2590, 'Stoneware, Soy Wax, Cotton-Rag Gift Box, Brass Seal', 'Box: 28 cm x 24 cm x 12 cm', 'Personalise with recipient name & occasion note.', 16, 'active', TRUE, TRUE, FALSE, TRUE, TRUE, 92, '5-7 business days'),
  ('44444444-4444-4444-8444-000000000017', '11111111-1111-4111-8111-000000000012', '22222222-2222-4222-8222-000000000003', 'Utsav Hammered Brass Lotus Urli', 'utsav-hammered-brass-lotus-urli', 'Festive floating flower bowl with 4 clay diyas', 'Demonstration Product: Hand-hammered brass lotus-rim urli accompanied by four hand-painted terracotta diyas for warm festive entryways.', 3400, 2890, 'Hand-Hammered Brass, Terracotta Clay Diyas', 'Urli Diameter: 28 cm; Height: 9 cm', 'Polish occasionally with tamarind or brass cream.', 12, 'active', TRUE, FALSE, TRUE, TRUE, FALSE, 88, '4-6 business days')
ON CONFLICT (slug) DO NOTHING;

-- 5. PRODUCT IMAGES
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) VALUES
  ('44444444-4444-4444-8444-000000000001', '/images/cat-jewellery.png', 'Surya Terracotta & Brass Necklace', TRUE, 1),
  ('44444444-4444-4444-8444-000000000001', '/images/prod-terracotta-earrings.png', 'Surya Terracotta detail view', FALSE, 2),
  ('44444444-4444-4444-8444-000000000002', '/images/prod-terracotta-earrings.png', 'Chandrika Crescent Drop Earrings', TRUE, 1),
  ('44444444-4444-4444-8444-000000000002', '/images/cat-jewellery.png', 'Chandrika styling view', FALSE, 2),
  ('44444444-4444-4444-8444-000000000003', '/images/cat-crochet.png', 'Olive Meadow Hand-Crochet Throw', TRUE, 1),
  ('44444444-4444-4444-8444-000000000003', '/images/prod-crochet-tote.png', 'Olive Meadow stitch texture', FALSE, 2),
  ('44444444-4444-4444-8444-000000000004', '/images/prod-crochet-tote.png', 'Daisy Bloom Crochet Shoulder Tote', TRUE, 1),
  ('44444444-4444-4444-8444-000000000004', '/images/cat-crochet.png', 'Daisy Bloom detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000005', '/images/cat-resin.png', 'Vana Pressed Botanical Resin Tray', TRUE, 1),
  ('44444444-4444-4444-8444-000000000005', '/images/prod-resin-coasters.png', 'Vana resin craft detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000006', '/images/prod-resin-coasters.png', 'Meadow Wildflower Coaster Quartet', TRUE, 1),
  ('44444444-4444-4444-8444-000000000006', '/images/cat-resin.png', 'Meadow Coaster lifestyle', FALSE, 2),
  ('44444444-4444-4444-8444-000000000007', '/images/cat-pottery.png', 'Aarav Fluted Terracotta Vase', TRUE, 1),
  ('44444444-4444-4444-8444-000000000007', '/images/prod-stoneware-mugs.png', 'Aarav stoneware glaze detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000008', '/images/prod-stoneware-mugs.png', 'Speckled Dawn Ceramic Mug Pair', TRUE, 1),
  ('44444444-4444-4444-8444-000000000008', '/images/cat-pottery.png', 'Speckled Dawn studio shelf', FALSE, 2),
  ('44444444-4444-4444-8444-000000000009', '/images/cat-macrame.png', 'Aranya Arch Macrame Wall Hanging', TRUE, 1),
  ('44444444-4444-4444-8444-000000000009', '/images/prod-macrame-planter.png', 'Aranya knot detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000010', '/images/prod-macrame-planter.png', 'Two-Tier Hanging Cotton Planter', TRUE, 1),
  ('44444444-4444-4444-8444-000000000010', '/images/cat-macrame.png', 'Planter cord detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000011', '/images/prod-brass-lantern.png', 'Noor Perforated Brass Lantern', TRUE, 1),
  ('44444444-4444-4444-8444-000000000011', '/images/cat-decor.png', 'Noor Lantern console styling', FALSE, 2),
  ('44444444-4444-4444-8444-000000000012', '/images/prod-wooden-tray.png', 'Channapatna Scalloped Mango Wood Platter', TRUE, 1),
  ('44444444-4444-4444-8444-000000000012', '/images/cat-wood.png', 'Mango wood grain detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000013', '/images/cat-paintings.png', 'Terracotta Horizon Textured Canvas', TRUE, 1),
  ('44444444-4444-4444-8444-000000000013', '/images/cat-decor.png', 'Canvas room view', FALSE, 2),
  ('44444444-4444-4444-8444-000000000014', '/images/cat-bags.png', 'Konkan Braided Jute & Cotton Tote', TRUE, 1),
  ('44444444-4444-4444-8444-000000000014', '/images/prod-crochet-tote.png', 'Braided strap detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000015', '/images/prod-botanical-candle.png', 'Sandalwood & Vetiver Ceramic Candle', TRUE, 1),
  ('44444444-4444-4444-8444-000000000015', '/images/cat-candles.png', 'Candle ambiance view', FALSE, 2),
  ('44444444-4444-4444-8444-000000000016', '/images/cat-gifts.png', 'Atelier Heirloom Gift Hamper', TRUE, 1),
  ('44444444-4444-4444-8444-000000000016', '/images/prod-botanical-candle.png', 'Hamper contents detail', FALSE, 2),
  ('44444444-4444-4444-8444-000000000017', '/images/cat-festive.png', 'Utsav Hammered Brass Lotus Urli', TRUE, 1),
  ('44444444-4444-4444-8444-000000000017', '/images/prod-brass-lantern.png', 'Festive brass glow', FALSE, 2);

-- 6. PRODUCT VARIANTS
INSERT INTO public.product_variants (product_id, variant_name, color_name, color_hex, size_label, price_delta_inr, stock_quantity, sku) VALUES
  ('44444444-4444-4444-8444-000000000001', 'Warm Terracotta', 'Terracotta', '#B66B4D', 'Standard', 0, 10, 'HC-JWL-001-TER'),
  ('44444444-4444-4444-8444-000000000001', 'Smoked Chocolate', 'Chocolate', '#382C25', 'Standard', 100, 8, 'HC-JWL-001-CHOC'),
  ('44444444-4444-4444-8444-000000000003', 'Olive & Ivory', 'Olive Green', '#737B55', '130 x 180 cm', 0, 5, 'HC-CRC-003-OLV'),
  ('44444444-4444-4444-8444-000000000003', 'Terracotta & Beige', 'Terracotta', '#B66B4D', '150 x 210 cm', 450, 4, 'HC-CRC-003-TER'),
  ('44444444-4444-4444-8444-000000000007', 'Raw Limestone', 'Warm Ivory', '#EDE4D7', '26 cm', 0, 9, 'HC-POT-007-IVR'),
  ('44444444-4444-4444-8444-000000000007', 'Kiln Terracotta', 'Terracotta', '#B66B4D', '32 cm', 350, 6, 'HC-POT-007-TER'),
  ('44444444-4444-4444-8444-000000000009', 'Natural Ecru', 'Warm Ivory', '#F8F4EC', '55 x 78 cm', 0, 7, 'HC-MAC-009-ECR'),
  ('44444444-4444-4444-8444-000000000009', 'Sage & Ecru', 'Olive Green', '#737B55', '65 x 90 cm', 500, 4, 'HC-MAC-009-SAG')
ON CONFLICT (sku) DO NOTHING;

-- 7. WATCH & SHOP VIDEOS
INSERT INTO public.videos (id, title, slug, caption, artisan_id, video_url, thumbnail_url, category_tag, duration_seconds, is_featured, sort_order) VALUES
  ('55555555-5555-4555-8555-000000000001', 'Throwing the Fluted Vase on the Wheel', 'throwing-fluted-vase', 'Watch Meera shape raw river clay into our signature Aarav Fluted Vase in Jaipur.', '22222222-2222-4222-8222-000000000001', '', '/images/cat-pottery.png', 'Pottery Making', 34, TRUE, 1),
  ('55555555-5555-4555-8555-000000000002', 'Knotting the Aranya Macramé Arch', 'knotting-aranya-arch', 'Behind the scenes of 3,000 hand-tied square knots on seasoned teak driftwood.', '22222222-2222-4222-8222-000000000002', '', '/images/cat-macrame.png', 'Macramé Craft', 28, TRUE, 2),
  ('55555555-5555-4555-8555-000000000003', 'Stitching Olive Meadow Granny Squares', 'stitching-olive-meadow', 'Slow morning crochet stitches in 100% combed organic cotton yarn.', '22222222-2222-4222-8222-000000000002', '', '/images/cat-crochet.png', 'Crochet Studio', 31, TRUE, 3),
  ('55555555-5555-4555-8555-000000000004', 'Hammering Raw Brass & Firing Clay Beads', 'hammering-brass-clay', 'See how terracotta beads meet hand-beaten Surya brass pendants.', '22222222-2222-4222-8222-000000000004', '', '/images/cat-jewellery.png', 'Jewellery Making', 26, TRUE, 4),
  ('55555555-5555-4555-8555-000000000005', 'Pouring Botanical Resin & Gold Leaf', 'pouring-botanical-resin', 'Layering pressed monsoon wildflowers inside the Vana Serving Tray.', '22222222-2222-4222-8222-000000000004', '', '/images/cat-resin.png', 'Resin Art', 29, TRUE, 5),
  ('55555555-5555-4555-8555-000000000006', 'Chiseling Scalloped Mango Wood', 'chiseling-mango-wood', 'Finishing raw mango wood platters with cold-pressed beeswax in Channapatna.', '22222222-2222-4222-8222-000000000003', '', '/images/prod-wooden-tray.png', 'Woodcraft BTS', 35, TRUE, 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.video_products (video_id, product_id) VALUES
  ('55555555-5555-4555-8555-000000000001', '44444444-4444-4444-8444-000000000007'),
  ('55555555-5555-4555-8555-000000000002', '44444444-4444-4444-8444-000000000009'),
  ('55555555-5555-4555-8555-000000000003', '44444444-4444-4444-8444-000000000003'),
  ('55555555-5555-4555-8555-000000000004', '44444444-4444-4444-8444-000000000001'),
  ('55555555-5555-4555-8555-000000000005', '44444444-4444-4444-8444-000000000005'),
  ('55555555-5555-4555-8555-000000000006', '44444444-4444-4444-8444-000000000012')
ON CONFLICT (video_id, product_id) DO NOTHING;

-- 8. COUPONS
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_inr, is_active) VALUES
  ('WELCOME10', '10% off your first handmade order', 'percentage', 10, 999, TRUE),
  ('ARTISAN250', 'Flat Rs. 250 off orders above Rs. 2,500', 'fixed', 250, 2500, TRUE),
  ('FESTIVE15', '15% off Festive & Gift hampers above Rs. 3,000', 'percentage', 15, 3000, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 9. HOMEPAGE BANNERS
INSERT INTO public.homepage_banners (title, subtitle, cta_label, cta_href, image_url, placement, is_active, sort_order) VALUES
  ('Every Piece Has a Story.', 'Discover beautiful handmade creations crafted in small batches by independent Indian artisans.', 'Shop Collection', '/shop', '/images/hero-atelier.png', 'hero', TRUE, 1),
  ('Crafted Slowly. Meant to Stay.', 'From sun-dried river clay to unbleached organic cotton—every object carries the warmth of human hands.', 'Discover Our Story', '/our-story', '/images/story-workshop.png', 'story', TRUE, 2)
ON CONFLICT DO NOTHING;

-- 10. DEMONSTRATION REVIEWS (Explicitly flagged is_demo = TRUE)
INSERT INTO public.reviews (product_id, reviewer_name, rating, title, comment, is_approved, is_demo) VALUES
  ('44444444-4444-4444-8444-000000000001', 'Sample Reviewer — Aditi S.', 5, 'Demonstration Review: Featherlight & sculptural', 'Sample demonstration review: The terracotta tone and hammered brass sit beautifully on linen outfits.', TRUE, TRUE),
  ('44444444-4444-4444-8444-000000000007', 'Sample Reviewer — Rohan M.', 5, 'Demonstration Review: Stunning matte clay texture', 'Sample demonstration review: Looks like a gallery piece on our entryway console.', TRUE, TRUE),
  ('44444444-4444-4444-8444-000000000008', 'Sample Reviewer — Priya K.', 5, 'Demonstration Review: Morning chai ritual upgraded', 'Sample demonstration review: Warm speckled glaze feels wonderful in the palm.', TRUE, TRUE)
ON CONFLICT DO NOTHING;
