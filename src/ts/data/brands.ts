/**
 * DIRECTORIO DE MARCAS — IMPORTACIONES DIMAHE S.A. DE C.V.
 * =========================================================
 * CÓMO AGREGAR IMÁGENES / LOGOS DE MARCAS:
 * 1. Guarda el logo (PNG transparente o JPG) en: public/images/brands/
 * 2. Usa el mismo nombre que aparece en el campo `image` (ej: public/images/brands/aisin.png)
 *    o cambia la ruta `image` por el nombre de tu archivo.
 * 3. Mientras el archivo no exista todavía, el sitio mostrará un diseño limpio
 *    con el nombre de la marca automáticamente (sin mostrar imágenes rotas).
 */

export interface BrandInfo {
  name: string;
  slug: string;
  featured: boolean;
  origin: string;
  specialty: string;
  /** Ruta opcional del logo en public/images/brands/<archivo>.png */
  image?: string;
}

export const ALL_BRANDS: BrandInfo[] = [
  {
    "name": "555J",
    "slug": "555j",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Suspensión y Dirección"
  },
  {
    "name": "ACCO",
    "slug": "acco",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ADVICS",
    "slug": "advics",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Sistema de Frenos"
  },
  {
    "name": "AISIN",
    "slug": "aisin",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Clutch, Bombas de Agua y Aceite"
  },
  {
    "name": "ARCO",
    "slug": "arco",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ASHIMORI",
    "slug": "ashimori",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "BEN",
    "slug": "ben",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "BGF",
    "slug": "bgf",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "BTK",
    "slug": "btk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "CENTURY",
    "slug": "century",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "CONTINEN",
    "slug": "continen",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "CTR",
    "slug": "ctr",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "CY",
    "slug": "cy",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "DAICHI",
    "slug": "daichi",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "DAIDO",
    "slug": "daido",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "DENSO",
    "slug": "denso",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Eléctrico, Bujías y Sensores"
  },
  {
    "name": "DOKURO",
    "slug": "dokuro",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "DREIK",
    "slug": "dreik",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "DT",
    "slug": "dt",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "EAGLE",
    "slug": "eagle",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "EKKO",
    "slug": "ekko",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ERISTIC",
    "slug": "eristic",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "EXEDY",
    "slug": "exedy",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Kits de Embrague y Discos Clutch"
  },
  {
    "name": "FBJ",
    "slug": "fbj",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "FGM",
    "slug": "fgm",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "FIC",
    "slug": "fic",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "FKG",
    "slug": "fkg",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "FUJI",
    "slug": "fuji",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "FV",
    "slug": "fv",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "GEN",
    "slug": "gen",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "GENUINE",
    "slug": "genuine",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "GMB",
    "slug": "gmb",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Bombas de Agua, Tensores y Cruces"
  },
  {
    "name": "HASAKI",
    "slug": "hasaki",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "HIBARI",
    "slug": "hibari",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "HIKARI",
    "slug": "hikari",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "HKT",
    "slug": "hkt",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "I&R",
    "slug": "iyr",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ICHIBAN",
    "slug": "ichiban",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "INTERBRAND",
    "slug": "interbrand",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "IRK",
    "slug": "irk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "IZUMI",
    "slug": "izumi",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "JBS",
    "slug": "jbs",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "JCAP",
    "slug": "jcap",
    "featured": true,
    "origin": "Japón Approved",
    "specialty": "Repuestos Automotrices Certificados"
  },
  {
    "name": "JOMO",
    "slug": "jomo",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "JSK",
    "slug": "jsk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KEYSTER",
    "slug": "keyster",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KGK",
    "slug": "kgk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KIA",
    "slug": "kia",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KIBOH",
    "slug": "kiboh",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KING PISTON",
    "slug": "king-piston",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KOYO",
    "slug": "koyo",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Balineras y Rodamientos"
  },
  {
    "name": "KP",
    "slug": "kp",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "KYOSAN",
    "slug": "kyosan",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "LUCAS",
    "slug": "lucas",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "LUK",
    "slug": "luk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MAP",
    "slug": "map",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MAXBULK",
    "slug": "maxbulk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MBS",
    "slug": "mbs",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MITSUBISHI",
    "slug": "mitsubishi",
    "featured": true,
    "origin": "OEM Original",
    "specialty": "Línea Original Japonesa"
  },
  {
    "name": "MIYACO",
    "slug": "miyaco",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MORSE",
    "slug": "morse",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MRK",
    "slug": "mrk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "MUSASHI",
    "slug": "musashi",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NACHI",
    "slug": "nachi",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Rodamientos Japoneses"
  },
  {
    "name": "NAKAMOTO",
    "slug": "nakamoto",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NAKARA",
    "slug": "nakara",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NAPCO",
    "slug": "napco",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NASAKI",
    "slug": "nasaki",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NBN",
    "slug": "nbn",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NDC",
    "slug": "ndc",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NDK",
    "slug": "ndk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NKK",
    "slug": "nkk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NKN",
    "slug": "nkn",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NPC",
    "slug": "npc",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NPW",
    "slug": "npw",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "NSK",
    "slug": "nsk",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Rodamientos de Precisión"
  },
  {
    "name": "NTN",
    "slug": "ntn",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Balineras de Rueda y Caja"
  },
  {
    "name": "OBC",
    "slug": "obc",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ON",
    "slug": "on",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ORIGINAL",
    "slug": "original",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "OSK",
    "slug": "osk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "PERFECT",
    "slug": "perfect",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "RIK",
    "slug": "rik",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Anillos de Pistón"
  },
  {
    "name": "ROCKY",
    "slug": "rocky",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SEIKEN",
    "slug": "seiken",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Bombas y Kits Hidráulicos"
  },
  {
    "name": "SEIWA",
    "slug": "seiwa",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SHIBUMI",
    "slug": "shibumi",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SKF",
    "slug": "skf",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SOG",
    "slug": "sog",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SUN",
    "slug": "sun",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "SUPERSEAL",
    "slug": "superseal",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TAIHO",
    "slug": "taiho",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Casquillos de Bancada y Biela"
  },
  {
    "name": "TAIWAN",
    "slug": "taiwan",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TAMA",
    "slug": "tama",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TBK JAPON",
    "slug": "tbk-japon",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TCIC",
    "slug": "tcic",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TE",
    "slug": "te",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TEIKIN",
    "slug": "teikin",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TERA",
    "slug": "tera",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TERADA",
    "slug": "terada",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TEZUKA",
    "slug": "tezuka",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "THO",
    "slug": "tho",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TOKICO",
    "slug": "tokico",
    "featured": true,
    "origin": "Japón OEM",
    "specialty": "Amortiguación y Frenos"
  },
  {
    "name": "TOP",
    "slug": "top",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TOTO",
    "slug": "toto",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TOYO",
    "slug": "toyo",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TOYONISA",
    "slug": "toyonisa",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TOYOTA",
    "slug": "toyota",
    "featured": true,
    "origin": "OEM Original",
    "specialty": "Línea Original Japonesa"
  },
  {
    "name": "TP",
    "slug": "tp",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TQW",
    "slug": "tqw",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TRC",
    "slug": "trc",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TRD",
    "slug": "trd",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TRW",
    "slug": "trw",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TW",
    "slug": "tw",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TZE-LOH",
    "slug": "tze-loh",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "TZK",
    "slug": "tzk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ULTRA POWER",
    "slug": "ultra-power",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "UNISOL",
    "slug": "unisol",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "URW",
    "slug": "urw",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "VALEO",
    "slug": "valeo",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "WTB",
    "slug": "wtb",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "YEC",
    "slug": "yec",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "YSK",
    "slug": "ysk",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ZETRA",
    "slug": "zetra",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ZND",
    "slug": "znd",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  },
  {
    "name": "ZUIKO",
    "slug": "zuiko",
    "featured": false,
    "origin": "Distribución DIMAHE",
    "specialty": "Repuestos Automotrices"
  }
];

export const FEATURED_BRANDS: BrandInfo[] = ALL_BRANDS.filter((b) => b.featured);
