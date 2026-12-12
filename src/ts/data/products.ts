/**
 * CATÁLOGO DE PRODUCTOS — IMPORTACIONES DIMAHE S.A. DE C.V.
 * =========================================================
 * CÓMO AGREGAR IMÁGENES DE CATEGORÍAS Y PRODUCTOS:
 * - Categorías: coloca tus fotos en public/images/categories/ (ej: motor.png, frenos.png)
 * - Productos individuales: coloca tus fotos en public/images/products/ (ej: alternador.jpg)
 *   y verifica que coincida con el campo `image` del producto.
 * - Mientras no subas la foto, cada tarjeta muestra un recuadro visual limpio listo para la foto.
 */

export type ProductCategoryId =
  | 'all'
  | 'motor'
  | 'transmision'
  | 'suspension'
  | 'frenos'
  | 'rodamientos'
  | 'electrico';

export interface ProductItem {
  id: number;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  /** Ruta de la foto del repuesto en public/images/products/ */
  image?: string;
}

export interface ProductCategoryMeta {
  id: Exclude<ProductCategoryId, 'all'>;
  nameEs: string;
  nameEn: string;
  descEs: string;
  descEn: string;
  icon: string;
  /** Ruta de la foto destacada de la categoría en public/images/categories/ */
  image: string;
  featuredBrands: string[];
}

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: 'motor',
    nameEs: 'Motor y Distribución',
    nameEn: 'Engine & Timing',
    descEs: 'Anillos, pistones, kits de tiempo, bombas de aceite, válvulas, empaques y casquillos de precisión japonesa.',
    descEn: 'Piston rings, pistons, timing kits, oil pumps, valves, gaskets, and Japanese-precision bearings.',
    icon: 'engine',
    image: '/images/categories/motor.jpg', // <-- Coloca tu imagen en public/images/categories/motor.jpg
    featuredBrands: ['AISIN', 'RIK', 'TEIKIN', 'TAIHO', 'DAIDO', 'OSK', 'NPW'],
  },
  {
    id: 'transmision',
    nameEs: 'Transmisión y Clutch',
    nameEn: 'Transmission & Clutch',
    descEs: 'Discos y prensas de clutch, kits de embrague, sincronizadores, cruces cardán y puntas de flecha.',
    descEn: 'Clutch discs and pressure plates, clutch kits, synchronizers, U-joints, and CV axles.',
    icon: 'gear',
    image: '/images/categories/transmision.jpg', // <-- Coloca tu imagen en public/images/categories/transmision.jpg
    featuredBrands: ['EXEDY', 'AISIN', 'LUK', 'VALEO', 'NKN', 'GMB'],
  },
  {
    id: 'suspension',
    nameEs: 'Suspensión y Dirección',
    nameEn: 'Suspension & Steering',
    descEs: 'Rótulas, terminales, brazos Pitman y locos, barras estabilizadoras, bujes y hules de alta resistencia.',
    descEn: 'Ball joints, tie rod ends, Pitman and idler arms, sway bars, bushings, and heavy-duty rubber mounts.',
    icon: 'suspension',
    image: '/images/categories/suspension.jpg', // <-- Coloca tu imagen en public/images/categories/suspension.jpg
    featuredBrands: ['555J', 'CTR', 'TOKICO', 'TRW', 'JCAP'],
  },
  {
    id: 'frenos',
    nameEs: 'Sistema de Frenos',
    nameEn: 'Brake Systems',
    descEs: 'Bombas madre y auxiliares de freno, kits de caliper y componentes hidráulicos con estándar OEM.',
    descEn: 'Master and wheel cylinders, caliper repair kits, and OEM-grade hydraulic brake components.',
    icon: 'brake',
    image: '/images/categories/frenos.jpg', // <-- Coloca tu imagen en public/images/categories/frenos.jpg
    featuredBrands: ['ADVICS', 'SEIKEN', 'MIYACO', 'AISIN', 'JCAP'],
  },
  {
    id: 'rodamientos',
    nameEs: 'Balineras y Rodamientos',
    nameEn: 'Bearings & Hubs',
    descEs: 'Balineras de rueda, caja, clutch, diferencial, volante, chumasera y bufas de fabricación japonesa.',
    descEn: 'Wheel, gearbox, clutch, differential, flywheel bearings, pillow blocks, and wheel hubs.',
    icon: 'bearing',
    image: '/images/categories/rodamientos.jpg', // <-- Coloca tu imagen en public/images/categories/rodamientos.jpg
    featuredBrands: ['KOYO', 'NSK', 'NTN', 'NACHI', 'SKF', 'FBJ'],
  },
  {
    id: 'electrico',
    nameEs: 'Eléctrico y Enfriamiento',
    nameEn: 'Electrical & Cooling',
    descEs: 'Alternadores, motores de arranque, bujías, sensores de oxígeno, termostatos, bombas de agua y fan clutch.',
    descEn: 'Alternators, starters, spark plugs, oxygen sensors, thermostats, water pumps, and fan clutches.',
    icon: 'electric',
    image: '/images/categories/electrico.jpg', // <-- Coloca tu imagen en public/images/categories/electrico.jpg
    featuredBrands: ['DENSO', 'GMB', 'NPW', 'TAMA', 'HKT', 'YEC', 'SEIWA'],
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    "id": 1,
    "name": "ALTERNADOR",
    "category": "electrico"
  },
  {
    "id": 2,
    "name": "ANILLOS",
    "category": "motor"
  },
  {
    "id": 3,
    "name": "BALINERA DE CAJA",
    "category": "rodamientos"
  },
  {
    "id": 4,
    "name": "BALINERA DE CENTRO",
    "category": "rodamientos"
  },
  {
    "id": 5,
    "name": "BALINERA DE CHARNELA",
    "category": "rodamientos"
  },
  {
    "id": 6,
    "name": "BALINERA DE CLUTCH",
    "category": "rodamientos"
  },
  {
    "id": 7,
    "name": "BALINERA DE DIFERENCIAL",
    "category": "rodamientos"
  },
  {
    "id": 8,
    "name": "BALINERA DE FLECHA",
    "category": "rodamientos"
  },
  {
    "id": 9,
    "name": "BALINERA DE PIÑON",
    "category": "rodamientos"
  },
  {
    "id": 10,
    "name": "BALINERA DE RUEDA",
    "category": "rodamientos"
  },
  {
    "id": 11,
    "name": "BALINERA UNIVERSAL",
    "category": "rodamientos"
  },
  {
    "id": 12,
    "name": "BALINERA DE VOLANTE",
    "category": "rodamientos"
  },
  {
    "id": 13,
    "name": "BANDA CANALEADA",
    "category": "motor"
  },
  {
    "id": 14,
    "name": "BANDA DE TIEMPO",
    "category": "motor"
  },
  {
    "id": 15,
    "name": "BARRA CENTRAL",
    "category": "suspension"
  },
  {
    "id": 16,
    "name": "BARRA ESTABILIZADORA",
    "category": "suspension"
  },
  {
    "id": 17,
    "name": "BOMBA DE ACEITE",
    "category": "motor"
  },
  {
    "id": 18,
    "name": "BOMBA DE AGUA",
    "category": "electrico"
  },
  {
    "id": 19,
    "name": "BOMBA AUXILIAR DE CLUTCH",
    "category": "transmision"
  },
  {
    "id": 20,
    "name": "BOMBA AUXILIAR DE FRENO",
    "category": "frenos"
  },
  {
    "id": 21,
    "name": "BOMBA GASOLINA",
    "category": "motor"
  },
  {
    "id": 22,
    "name": "BOMBA MADRE DE CLUTCH",
    "category": "transmision"
  },
  {
    "id": 23,
    "name": "BOMBA MADRE DE FRENO",
    "category": "frenos"
  },
  {
    "id": 24,
    "name": "BOTADORES DE MOTOR",
    "category": "motor"
  },
  {
    "id": 25,
    "name": "BRAZO LOCO",
    "category": "suspension"
  },
  {
    "id": 26,
    "name": "BRAZO PITMAN",
    "category": "suspension"
  },
  {
    "id": 27,
    "name": "BRAZO DE TENSOR HIDRAULICO",
    "category": "suspension"
  },
  {
    "id": 28,
    "name": "BUFA DE RUEDA",
    "category": "rodamientos"
  },
  {
    "id": 29,
    "name": "BUJE DE BIELA",
    "category": "suspension"
  },
  {
    "id": 30,
    "name": "BUJE DE BRONCE",
    "category": "suspension"
  },
  {
    "id": 31,
    "name": "BUJE DE EJE LEVA",
    "category": "suspension"
  },
  {
    "id": 32,
    "name": "BUJE DE EJE SILENCIOSO",
    "category": "suspension"
  },
  {
    "id": 33,
    "name": "BUJE DE HOJA DE RESORTE",
    "category": "suspension"
  },
  {
    "id": 34,
    "name": "BUJE DE PALANCA",
    "category": "suspension"
  },
  {
    "id": 35,
    "name": "BUJE DE TENSOR",
    "category": "suspension"
  },
  {
    "id": 36,
    "name": "BUJE DE TIJERA",
    "category": "suspension"
  },
  {
    "id": 37,
    "name": "BUJE DE TORNILLO DE TORSION",
    "category": "suspension"
  },
  {
    "id": 38,
    "name": "BUJIA DE MOTOR",
    "category": "electrico"
  },
  {
    "id": 39,
    "name": "BULBO DE ACEITE UNIVERSAL",
    "category": "electrico"
  },
  {
    "id": 40,
    "name": "CABLES DE BUJIA",
    "category": "electrico"
  },
  {
    "id": 41,
    "name": "CAJA DE TRANSMICION",
    "category": "transmision"
  },
  {
    "id": 42,
    "name": "CALENTADOR",
    "category": "electrico"
  },
  {
    "id": 43,
    "name": "CAMISAS DE MOTOR",
    "category": "motor"
  },
  {
    "id": 44,
    "name": "CASQUILLOS DE BANCADA",
    "category": "motor"
  },
  {
    "id": 45,
    "name": "CASQUILLOS DE BIELA",
    "category": "motor"
  },
  {
    "id": 46,
    "name": "CHUMASERA",
    "category": "rodamientos"
  },
  {
    "id": 47,
    "name": "COUPLING",
    "category": "transmision"
  },
  {
    "id": 48,
    "name": "CRUZ CARDAN",
    "category": "transmision"
  },
  {
    "id": 49,
    "name": "CUÑAS DE SINCRONIZADOR",
    "category": "transmision"
  },
  {
    "id": 50,
    "name": "DIAFRAGMA DE CARBURADOR",
    "category": "motor"
  },
  {
    "id": 51,
    "name": "DISCO CLUTCH",
    "category": "transmision"
  },
  {
    "id": 52,
    "name": "EMPAQUE DE CULATA",
    "category": "motor"
  },
  {
    "id": 53,
    "name": "ENGRANAJE DE BOMBA DE ACEITE",
    "category": "motor"
  },
  {
    "id": 54,
    "name": "FAN CLUTCH",
    "category": "transmision"
  },
  {
    "id": 55,
    "name": "FLOTADOR DE TANQUE",
    "category": "electrico"
  },
  {
    "id": 56,
    "name": "GUACHAS DE MUÑON",
    "category": "suspension"
  },
  {
    "id": 57,
    "name": "GUIAS DE VALVULAS",
    "category": "motor"
  },
  {
    "id": 58,
    "name": "HULE DE AMORTIGUADOR",
    "category": "suspension"
  },
  {
    "id": 59,
    "name": "HULE DE BARRA ESTABILIZADORA",
    "category": "suspension"
  },
  {
    "id": 60,
    "name": "HULE DE HOJA DE RESORTE",
    "category": "suspension"
  },
  {
    "id": 61,
    "name": "HULE DE TENSORA",
    "category": "suspension"
  },
  {
    "id": 62,
    "name": "HULE DE TIJERA",
    "category": "suspension"
  },
  {
    "id": 63,
    "name": "INYECTOR DE MOTOR",
    "category": "motor"
  },
  {
    "id": 64,
    "name": "KING PIN",
    "category": "rodamientos"
  },
  {
    "id": 65,
    "name": "KIT DE BOMBA AUXILIAR CLUTCH",
    "category": "transmision"
  },
  {
    "id": 66,
    "name": "KIT DE BOMBA MADRE CLUTCH",
    "category": "transmision"
  },
  {
    "id": 67,
    "name": "KIT DE BOMBA MADRE FRENO",
    "category": "frenos"
  },
  {
    "id": 68,
    "name": "KIT DE CADENA",
    "category": "motor"
  },
  {
    "id": 69,
    "name": "KIT DE CALIPER",
    "category": "frenos"
  },
  {
    "id": 70,
    "name": "KIT CARBURADOR",
    "category": "motor"
  },
  {
    "id": 71,
    "name": "KIT DE EMBRAGUE",
    "category": "transmision"
  },
  {
    "id": 72,
    "name": "KIT DE EMPAQUE MOTOR",
    "category": "motor"
  },
  {
    "id": 73,
    "name": "KIT DE ENGRANAJE BOMBA ACEITE",
    "category": "motor"
  },
  {
    "id": 74,
    "name": "KIT DE SECTOR HIDRAULICO",
    "category": "suspension"
  },
  {
    "id": 75,
    "name": "KIT DETERMINAL",
    "category": "suspension"
  },
  {
    "id": 76,
    "name": "KIT DE TIEMPO",
    "category": "motor"
  },
  {
    "id": 77,
    "name": "MEDIAS LUNAS MOTOR",
    "category": "motor"
  },
  {
    "id": 78,
    "name": "MOTOR DE ARRANQUE",
    "category": "electrico"
  },
  {
    "id": 79,
    "name": "MUÑEQUIN",
    "category": "suspension"
  },
  {
    "id": 80,
    "name": "PERNO DE RUEDA",
    "category": "suspension"
  },
  {
    "id": 81,
    "name": "PIN DE TIJERA",
    "category": "suspension"
  },
  {
    "id": 82,
    "name": "PISTON",
    "category": "motor"
  },
  {
    "id": 83,
    "name": "PLANETARIO",
    "category": "transmision"
  },
  {
    "id": 84,
    "name": "POLVERAS",
    "category": "suspension"
  },
  {
    "id": 85,
    "name": "PRENSA CLUTCH",
    "category": "transmision"
  },
  {
    "id": 86,
    "name": "PUNTA DE FLECHA",
    "category": "transmision"
  },
  {
    "id": 87,
    "name": "RETENEDOR",
    "category": "motor"
  },
  {
    "id": 88,
    "name": "RODO DE TENSOR",
    "category": "rodamientos"
  },
  {
    "id": 89,
    "name": "ROTULA",
    "category": "suspension"
  },
  {
    "id": 90,
    "name": "SEGURO FLECHA",
    "category": "transmision"
  },
  {
    "id": 91,
    "name": "SELLOS VALVULAS",
    "category": "motor"
  },
  {
    "id": 92,
    "name": "SENSOR OXIGENO",
    "category": "electrico"
  },
  {
    "id": 93,
    "name": "SINCRONIZADOR",
    "category": "transmision"
  },
  {
    "id": 94,
    "name": "TAPADERA DE DISTRIBUIDOR",
    "category": "electrico"
  },
  {
    "id": 95,
    "name": "TAPON DE RADIADOR",
    "category": "electrico"
  },
  {
    "id": 96,
    "name": "TENSOR DE BANDA",
    "category": "motor"
  },
  {
    "id": 97,
    "name": "TENSOR DE CADENA DE TIEMPO",
    "category": "motor"
  },
  {
    "id": 98,
    "name": "TENSOR HID",
    "category": "motor"
  },
  {
    "id": 99,
    "name": "TERMINAL",
    "category": "suspension"
  },
  {
    "id": 100,
    "name": "TERMOSTATO",
    "category": "electrico"
  },
  {
    "id": 101,
    "name": "TOPE DE DIRECCION",
    "category": "suspension"
  },
  {
    "id": 102,
    "name": "TORNILLO EXCENTRICO",
    "category": "suspension"
  },
  {
    "id": 103,
    "name": "TRANSFER",
    "category": "transmision"
  },
  {
    "id": 104,
    "name": "VACUUM",
    "category": "electrico"
  },
  {
    "id": 105,
    "name": "VALVULAS",
    "category": "motor"
  },
  {
    "id": 106,
    "name": "VALVULAS PCV",
    "category": "motor"
  },
  {
    "id": 107,
    "name": "VENTILADORA",
    "category": "electrico"
  },
  {
    "id": 108,
    "name": "VOLANTE",
    "category": "transmision"
  }
];
