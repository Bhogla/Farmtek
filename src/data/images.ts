/**
 * Shared image-asset definitions.
 *
 * Every image used on the site is defined here once. All paths are
 * relative to public/assets/ and must be referenced as /assets/<path>
 * in code. Data files import from here rather than repeating paths.
 *
 * ImageAsset shape matches ResponsiveImage props exactly.
 * lgW/smW are the REAL pixel widths of each file — from image-manifest.json.
 */

export type ImageAsset = {
  lg: string;
  sm: string;
  lgW: number;
  smW: number;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
};

// ---------------------------------------------------------------------------
// Page header banners — AI-generated, 16:9
// ---------------------------------------------------------------------------

export const headerBanners = {
  about: {
    lg: "/assets/images/headers/header-about-lg.webp",
    sm: "/assets/images/headers/header-about-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Modern solar hardware factory building at sunrise with hills behind and galvanised steel structures stacked in the yard",
  } satisfies ImageAsset,
  products: {
    lg: "/assets/images/headers/header-products-lg.webp",
    sm: "/assets/images/headers/header-products-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Galvanised steel channels, an electrical distribution board and LED street-light heads arranged on a factory floor",
    objectPosition: "center 40%",
  } satisfies ImageAsset,
  projects: {
    lg: "/assets/images/headers/header-projects-lg.webp",
    sm: "/assets/images/headers/header-projects-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Aerial view of a large industrial rooftop covered in rows of solar panels",
  } satisfies ImageAsset,
  manufacturing: {
    lg: "/assets/images/headers/header-manufacturing-lg.webp",
    sm: "/assets/images/headers/header-manufacturing-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Workers at cutting and welding stations in a long, bright steel fabrication shop",
    objectPosition: "center 60%",
  } satisfies ImageAsset,
  contact: {
    lg: "/assets/images/headers/header-contact-lg.webp",
    sm: "/assets/images/headers/header-contact-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Engineer and client reviewing a solar plant layout drawing at an office table",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Product photos — AI-generated, 4:3
// ---------------------------------------------------------------------------

export const productPhotos = {
  mountingStructures: {
    lg: "/assets/images/products/product-mounting-structures-lg.webp",
    sm: "/assets/images/products/product-mounting-structures-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Galvanised steel ground-mount frames supporting rows of solar panels",
  } satisfies ImageAsset,
  acdbDcdb: {
    lg: "/assets/images/products/product-acdb-dcdb-lg.webp",
    sm: "/assets/images/products/product-acdb-dcdb-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Open grey distribution enclosure with neatly wired breakers and surge protection devices",
  } satisfies ImageAsset,
  lighting: {
    lg: "/assets/images/products/product-lighting-lg.webp",
    sm: "/assets/images/products/product-lighting-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Solar LED street lights glowing along an industrial road at dusk",
  } satisfies ImageAsset,
  customFabrication: {
    lg: "/assets/images/products/product-custom-fabrication-lg.webp",
    sm: "/assets/images/products/product-custom-fabrication-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Welder in protective mask welding a steel bracket assembly",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Manufacturing photos — AI-generated, mix of 16:9 (wide) and 1:1 (square)
// ---------------------------------------------------------------------------

export const manufacturingPhotos = {
  floorWide: {
    lg: "/assets/images/manufacturing/mfg-floor-wide-lg.webp",
    sm: "/assets/images/manufacturing/mfg-floor-wide-sm.webp",
    lgW: 1600, smW: 720, width: 1600, height: 900,
    alt: "Organised steel fabrication floor with machines, stacked steel profiles and workers in safety gear",
  } satisfies ImageAsset,
  cutting: {
    lg: "/assets/images/manufacturing/mfg-cutting-lg.webp",
    sm: "/assets/images/manufacturing/mfg-cutting-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Machine punching holes in a galvanised steel channel guided by a gloved hand",
  } satisfies ImageAsset,
  welding: {
    lg: "/assets/images/manufacturing/mfg-welding-lg.webp",
    sm: "/assets/images/manufacturing/mfg-welding-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Close-up of a welder joining steel sections with sparks flying",
  } satisfies ImageAsset,
  galvanising: {
    lg: "/assets/images/manufacturing/mfg-galvanising-lg.webp",
    sm: "/assets/images/manufacturing/mfg-galvanising-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Stack of galvanised steel channels with punched holes",
  } satisfies ImageAsset,
  boardAssembly: {
    lg: "/assets/images/manufacturing/mfg-board-assembly-lg.webp",
    sm: "/assets/images/manufacturing/mfg-board-assembly-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Technician fitting circuit breakers inside an electrical distribution board",
  } satisfies ImageAsset,
  inspection: {
    lg: "/assets/images/manufacturing/mfg-inspection-lg.webp",
    sm: "/assets/images/manufacturing/mfg-inspection-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Inspector measuring a galvanised steel part with a vernier calliper",
  } satisfies ImageAsset,
  dispatch: {
    lg: "/assets/images/manufacturing/mfg-dispatch-lg.webp",
    sm: "/assets/images/manufacturing/mfg-dispatch-sm.webp",
    lgW: 1254, smW: 600, width: 1254, height: 1254,
    alt: "Workers checking a truck loaded with strapped bundles of steel structures",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Structure type photos — AI-generated, 4:3
// ---------------------------------------------------------------------------

export const structurePhotos = {
  rccRooftop: {
    lg: "/assets/images/structures/structure-rcc-rooftop-lg.webp",
    sm: "/assets/images/structures/structure-rcc-rooftop-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Tilted solar panels on elevated steel structures on a flat concrete rooftop, hills behind",
  } satisfies ImageAsset,
  metalShed: {
    lg: "/assets/images/structures/structure-metal-shed-lg.webp",
    sm: "/assets/images/structures/structure-metal-shed-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Solar panels mounted flush on a sloped metal-sheet industrial roof",
  } satisfies ImageAsset,
  groundMount: {
    lg: "/assets/images/structures/structure-ground-mount-lg.webp",
    sm: "/assets/images/structures/structure-ground-mount-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Ground-mounted solar panel rows on open land with mountains on the horizon",
  } satisfies ImageAsset,
  carport: {
    lg: "/assets/images/structures/structure-carport-lg.webp",
    sm: "/assets/images/structures/structure-carport-sm.webp",
    lgW: 1448, smW: 720, width: 1448, height: 1086,
    alt: "Solar carport canopy over parked cars beside an office building",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Industry photos — AI-generated, 3:2
// ---------------------------------------------------------------------------

export const industryPhotos = {
  manufacturing: {
    lg: "/assets/images/industries/industry-manufacturing-lg.webp",
    sm: "/assets/images/industries/industry-manufacturing-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Aerial view of a factory building with a rooftop covered in solar panels",
  } satisfies ImageAsset,
  warehouse: {
    lg: "/assets/images/industries/industry-warehouse-lg.webp",
    sm: "/assets/images/industries/industry-warehouse-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Logistics warehouse with rooftop solar and trucks at the loading docks",
  } satisfies ImageAsset,
  coldStorage: {
    lg: "/assets/images/industries/industry-cold-storage-lg.webp",
    sm: "/assets/images/industries/industry-cold-storage-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Cold storage building with rooftop solar and refrigerated trucks",
  } satisfies ImageAsset,
  hospital: {
    lg: "/assets/images/industries/industry-hospital-lg.webp",
    sm: "/assets/images/industries/industry-hospital-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Modern multi-storey institutional building with solar panels on the roof",
  } satisfies ImageAsset,
  campus: {
    lg: "/assets/images/industries/industry-campus-lg.webp",
    sm: "/assets/images/industries/industry-campus-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Campus buildings with rooftop solar among green lawns and trees",
  } satisfies ImageAsset,
  commercial: {
    lg: "/assets/images/industries/industry-commercial-lg.webp",
    sm: "/assets/images/industries/industry-commercial-sm.webp",
    lgW: 1536, smW: 720, width: 1536, height: 1024,
    alt: "Commercial complex with a large solar rooftop in a city",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Legacy Dev Bhoomi copies — kept only for "Part of Dev Bhoomi group" section
// ---------------------------------------------------------------------------

export const headerImages = {
  about: {
    lg: "/assets/images/headers/about-wide-lg.webp",
    sm: "/assets/images/headers/about-wide-sm.webp",
    lgW: 1800, smW: 900, width: 1800, height: 600,
    alt: "Solar panels on rooftops across a hill town in the Doon Valley at golden hour",
  } satisfies ImageAsset,
} as const;
