export type Product = {
  id: number;
  slug: string;
  name: string;
  category: 'Furniture' | 'Lighting' | 'Decor' | 'Outdoor' | 'Accessories';
  price: string;
  material: string;
  dimensions: string;
  description: string;
  images: string[];
  featured?: boolean;
  new?: boolean;
};

const image = (id: string, width = 1200, height = 1500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;

const entries: Product[] = [
  ['aurelia-lounge-chair', 'Aurelia Lounge Chair', 'Furniture', 'IDR 8.900.000', 'Natural oak + linen', '78 × 82 × 76 cm', 'A quiet silhouette with a generous seat, balanced by the enduring warmth of natural oak.', 'photo-1586023492125-27b2c045efd7', true, true],
  ['mara-console', 'Mara Console', 'Furniture', 'IDR 12.500.000', 'Solid teak', '180 × 42 × 78 cm', 'A considered console in solid teak, shaped for entryways and slow morning rituals.', 'photo-1618220179428-22790b461013', true, false],
  ['arden-dining-chair', 'Arden Dining Chair', 'Furniture', 'IDR 4.200.000', 'Boucle + oak', '52 × 56 × 79 cm', 'Soft boucle and a sculpted timber frame bring tactility to the everyday table.', 'photo-1549497538-303791108f95', true, true],
  ['solenne-bedside', 'Solenne Bedside', 'Furniture', 'IDR 5.800.000', 'Smoked oak', '55 × 43 × 58 cm', 'An architectural bedside table with a discreet drawer and softly rounded edge.', 'photo-1595515106969-1ce29566ff1c', false, false],
  ['orion-bookshelf', 'Orion Bookshelf', 'Furniture', 'IDR 16.750.000', 'American walnut', '90 × 38 × 196 cm', 'Open shelving that lets books, objects, and the light between them become part of the room.', 'photo-1594620302200-9a762244a156', false, false],
  ['elara-side-table', 'Elara Side Table', 'Furniture', 'IDR 3.950.000', 'Travertine', '45 × 45 × 52 cm', 'A monolithic side table with a honed surface and a sense of calm permanence.', 'photo-1494438639946-1ebd1d20bf85', false, false],
  ['caspian-sofa', 'Caspian Sofa', 'Furniture', 'IDR 24.900.000', 'Linen + ash', '240 × 100 × 78 cm', 'Deep comfort, precise proportions, and a low profile made for unhurried afternoons.', 'photo-1550254478-ead40cc54513', false, false],
  ['nara-coffee-table', 'Nara Coffee Table', 'Furniture', 'IDR 7.600.000', 'Blackened ash', '120 × 70 × 38 cm', 'A low, generous form that anchors a seating arrangement without demanding attention.', 'photo-1532372320572-cda25653a26d', false, false],
  ['theo-desk', 'Theo Writing Desk', 'Furniture', 'IDR 9.850.000', 'Oak + leather', '140 × 60 × 75 cm', 'A focused work surface for rooms where work and living share the same rhythm.', 'photo-1497366811353-6870744d04b2', false, false],
  ['linden-stool', 'Linden Counter Stool', 'Furniture', 'IDR 3.450.000', 'Teak + woven cane', '46 × 50 × 92 cm', 'A hand-woven seat and a quietly tapered frame for relaxed, elevated dining.', 'photo-1560448205-4d6b3b4a2f2f', false, false],
  ['vesper-sideboard', 'Vesper Sideboard', 'Furniture', 'IDR 18.200.000', 'Oak veneer', '200 × 45 × 76 cm', 'Long lines and considered storage bring order to dining rooms and open-plan spaces.', 'photo-1556228453-efd6c1ff04f6', false, false],
  ['aline-bench', 'Aline Bench', 'Furniture', 'IDR 6.250.000', 'Boucle + walnut', '130 × 45 × 48 cm', 'A versatile bench with a soft, sculptural volume and a grounded walnut base.', 'photo-1583847268964-b28dc8f51f92', false, false],
  ['luma-pendant', 'Luma Pendant', 'Lighting', 'IDR 3.800.000', 'Brushed brass + glass', 'Ø 38 × 32 cm', 'A warm pool of light held in a hand-finished glass globe.', 'photo-1540932239986-30128078f3c5', true, true],
  ['noa-floor-lamp', 'Noa Floor Lamp', 'Lighting', 'IDR 5.650.000', 'Linen + bronze', '42 × 42 × 142 cm', 'Soft linen diffuses a low, atmospheric glow beside a sofa or reading chair.', 'photo-1507473885765-e6ed057f782c', false, false],
  ['sora-wall-light', 'Sora Wall Light', 'Lighting', 'IDR 2.950.000', 'Aged brass', '18 × 12 × 28 cm', 'A small architectural gesture for hallways, bedside walls, and quiet corners.', 'photo-1524484485831-a92ffc0de03f', false, false],
  ['mira-table-lamp', 'Mira Table Lamp', 'Lighting', 'IDR 2.650.000', 'Travertine + cotton', '28 × 28 × 43 cm', 'A tactile stone base paired with a linen shade for a gentle evening glow.', 'photo-1560185007-c5ca9d2c014d', false, false],
  ['halo-chandelier', 'Halo Chandelier', 'Lighting', 'IDR 11.500.000', 'Brass + opal glass', 'Ø 88 × 38 cm', 'A restrained constellation of opal glass, designed to gather a room together.', 'photo-1513506003901-1e6a229e2d15', false, false],
  ['cove-vase', 'Cove Vessel', 'Decor', 'IDR 1.450.000', 'Hand-thrown ceramic', '24 × 24 × 32 cm', 'A singular ceramic vessel with a mineral glaze and imperfectly perfect profile.', 'photo-1612196808214-b8e1d6145a8c', true, false],
  ['forma-sculpture', 'Forma Sculpture', 'Decor', 'IDR 2.200.000', 'Cast stone', '18 × 14 × 30 cm', 'An abstract object that rewards changing light and close observation.', 'photo-1549490349-8643362247b5', false, false],
  ['wren-mirror', 'Wren Mirror', 'Decor', 'IDR 4.750.000', 'Oak + antique glass', '70 × 4 × 96 cm', 'A warm timber frame that adds depth without visual noise.', 'photo-1618219908412-a29a1bb7b86e', false, false],
  ['terra-bowl', 'Terra Bowl', 'Decor', 'IDR 980.000', 'Hand-finished terracotta', 'Ø 34 × 9 cm', 'A low, textural bowl for a console, dining table, or a collection of small finds.', 'photo-1610701596007-11502861dcfa', false, false],
  ['arcus-candleholder', 'Arcus Candleholder', 'Decor', 'IDR 1.250.000', 'Travertine', '12 × 12 × 20 cm', 'A weighty little object that makes a table feel considered after dark.', 'photo-1603006905003-be475563bc59', false, false],
  ['dune-lounge', 'Dune Lounge Chair', 'Outdoor', 'IDR 7.950.000', 'Teak + outdoor canvas', '76 × 80 × 74 cm', 'Weather-ready comfort with the same considered silhouette as an indoor piece.', 'photo-1600210492486-724fe5c67fb0', true, true],
  ['sana-dining-table', 'Sana Dining Table', 'Outdoor', 'IDR 21.500.000', 'Solid teak', '220 × 100 × 76 cm', 'A generous table made for long lunches, late light, and open-air gatherings.', 'photo-1600585154340-be6161a56a0c', false, false],
  ['rio-side-table', 'Rio Side Table', 'Outdoor', 'IDR 3.200.000', 'Powder-coated steel', '48 × 48 × 48 cm', 'A precise outdoor accent with a finish designed to age gracefully.', 'photo-1600607687939-ce8a6c25118c', false, false],
  ['cala-daybed', 'Cala Daybed', 'Outdoor', 'IDR 15.900.000', 'Teak + canvas', '190 × 78 × 38 cm', 'A low daybed for the edge of a pool, garden, or a long afternoon in the sun.', 'photo-1600566753086-00f18fb6b3ea', false, false],
  ['ora-planter', 'Ora Planter', 'Outdoor', 'IDR 2.100.000', 'Fibre cement', 'Ø 45 × 52 cm', 'A substantial planter with a soft mineral finish for bringing greenery into view.', 'photo-1485955900006-10f4d324d411', false, false],
  ['linen-throw', 'Linen Throw', 'Accessories', 'IDR 1.850.000', 'Washed linen', '140 × 200 cm', 'A softly crinkled layer in a natural, breathable weave.', 'photo-1595526114035-0d45ed16cfbf', false, false],
  ['oak-tray', 'Oak Serving Tray', 'Accessories', 'IDR 1.150.000', 'Solid oak', '48 × 32 × 5 cm', 'A simple, useful object with a deep edge and a beautifully tactile finish.', 'photo-1507003211169-0a1dd7228f2d', false, false],
  ['atelier-book', 'The Atelier Book', 'Accessories', 'IDR 890.000', 'Linen-bound paper', '24 × 31 × 4 cm', 'A visual study of materials, interiors, and the spaces between objects.', 'photo-1544947950-fa07a98d237f', false, false],
  ['moss-cushion', 'Moss Cushion', 'Accessories', 'IDR 780.000', 'Cotton boucle', '50 × 50 cm', 'A tactile accent in a muted moss tone, made for layering.', 'photo-1507652313519-d4e9174996dd', false, false],
  ['stone-bookend', 'Stone Bookend', 'Accessories', 'IDR 1.350.000', 'River stone', '14 × 8 × 18 cm', 'A pair of naturally shaped stone bookends with a quiet, substantial presence.', 'photo-1524758631624-e2822e304c36', false, false]
].map((entry, index) => {
  const [slug, name, category, price, material, dimensions, description, photo, featured, isNew] = entry as [string, string, Product['category'], string, string, string, string, string, boolean, boolean];
  return {
    id: index + 1,
    slug,
    name,
    category,
    price,
    material,
    dimensions,
    description,
    images: [image(photo), image(photo, 900, 1100)],
    featured,
    new: isNew
  };
});

export const products: Product[] = entries;
export const featuredProducts = products.filter((product) => product.featured);

export const categories = [
  { name: 'Furniture', slug: 'furniture', photo: image('photo-1586023492125-27b2c045efd7', 1500, 1800), description: 'Essential forms for living beautifully.' },
  { name: 'Lighting', slug: 'lighting', photo: image('photo-1540932239986-30128078f3c5', 1100, 1300), description: 'Light that shapes an atmosphere.' },
  { name: 'Decor', slug: 'decor', photo: image('photo-1612196808214-b8e1d6145a8c', 1000, 1300), description: 'Objects with a story to tell.' },
  { name: 'Outdoor', slug: 'outdoor', photo: image('photo-1600585154340-be6161a56a0c', 1200, 1500), description: 'A slower way to live outside.' },
  { name: 'Accessories', slug: 'accessories', photo: image('photo-1595526114035-0d45ed16cfbf', 900, 1200), description: 'The finishing details.' }
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
