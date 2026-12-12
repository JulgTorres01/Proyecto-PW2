export interface SalesZone {
  id: string;
  nameEs: string;
  nameEn: string;
  phone: string;
  whatsapp: string;
  citiesEs: string[];
  citiesEn: string[];
  departments: string[];
  color: string;
  descriptionEs: string;
  descriptionEn: string;
}

export const HQ_CONTACT = {
  company: 'Importaciones Dimahe S.A. de C.V.',
  taglineEs: 'Distribuidora Mayorista de Repuestos Automotrices',
  taglineEn: 'Wholesale Automotive Spare Parts Distributor',
  city: 'Tegucigalpa, Honduras',
  phone: '+504 3182-8671',
  whatsapp: '50431828671',
  email: 'Importaciones_h@hotmail.com',
};

export const SALES_ZONES: SalesZone[] = [
  {
    id: 'tegucigalpa',
    nameEs: 'Tegucigalpa (Sede Central)',
    nameEn: 'Tegucigalpa (Headquarters)',
    phone: '+504 3328-3722',
    whatsapp: '50433283722',
    citiesEs: ['Tegucigalpa', 'Comayagüela', 'Distrito Central'],
    citiesEn: ['Tegucigalpa', 'Comayagüela', 'Central District'],
    departments: ['francisco-morazan'],
    color: '#E30613',
    descriptionEs: 'Atención directa para talleres, casas de repuestos y mayoristas en Tegucigalpa y Francisco Morazán.',
    descriptionEn: 'Direct wholesale support for workshops, auto parts stores, and distributors in Tegucigalpa & Francisco Morazán.',
  },
  {
    id: 'sur-centro',
    nameEs: 'Zona Sur y Centro-Oriente',
    nameEn: 'South & Central-East Zone',
    phone: '+504 3287-9803',
    whatsapp: '50432879803',
    citiesEs: ['Choluteca', 'Danlí', 'Comayagua', 'Talanga', 'Valle', 'La Paz'],
    citiesEn: ['Choluteca', 'Danlí', 'Comayagua', 'Talanga', 'Valle', 'La Paz'],
    departments: ['choluteca', 'el-paraiso', 'comayagua', 'valle', 'la-paz'],
    color: '#C4161C',
    descriptionEs: 'Ruta comercial dedicada cubriendo Choluteca, Danlí (El Paraíso), Comayagua y Talanga.',
    descriptionEn: 'Dedicated sales route covering Choluteca, Danlí (El Paraíso), Comayagua, and Talanga.',
  },
  {
    id: 'occidente',
    nameEs: 'Zona Occidente',
    nameEn: 'Western Zone',
    phone: '+504 3391-6065',
    whatsapp: '50433916065',
    citiesEs: ['Santa Rosa de Copán', 'Copán Ruinas', 'Ocotepeque', 'Lempira', 'Santa Bárbara', 'Intibucá'],
    citiesEn: ['Santa Rosa de Copán', 'Copán Ruinas', 'Ocotepeque', 'Lempira', 'Santa Bárbara', 'Intibucá'],
    departments: ['copan', 'ocotepeque', 'lempira', 'santa-barbara', 'intibuca'],
    color: '#1E3A5F',
    descriptionEs: 'Cobertura mayorista en todo el corredor occidental: Santa Rosa de Copán, Copán Ruinas y departamentos vecinos.',
    descriptionEn: 'Wholesale coverage across Western Honduras: Santa Rosa de Copán, Copán Ruinas, and neighboring departments.',
  },
  {
    id: 'litoral-oriente',
    nameEs: 'Zona Olancho y Litoral Atlántico',
    nameEn: 'Olancho & Atlantic Coast Zone',
    phone: '+504 8831-3456',
    whatsapp: '50488313456',
    citiesEs: ['Olancho (Juticalpa / Catacamas)', 'Atlántida (La Ceiba / Tela)', 'Colón (Tocoa / Trujillo)'],
    citiesEn: ['Olancho (Juticalpa / Catacamas)', 'Atlántida (La Ceiba / Tela)', 'Colón (Tocoa / Trujillo)'],
    departments: ['olancho', 'atlantida', 'colon', 'gracias-a-dios', 'islas-bahia'],
    color: '#2B4C7E',
    descriptionEs: 'Asesoría y despachos programados para Olancho, Atlántida, Colón y zona nororiental.',
    descriptionEn: 'Dedicated advisor and scheduled dispatches for Olancho, Atlántida, Colón, and the northeast corridor.',
  },
  {
    id: 'norte',
    nameEs: 'Zona Norte (Cortés y Yoro)',
    nameEn: 'Northern Zone (Cortés & Yoro)',
    phone: '+504 8953-8051',
    whatsapp: '50489538051',
    citiesEs: ['Cortés (San Pedro Sula, Choloma, Puerto Cortés)', 'Yoro (El Progreso, Olanchito)'],
    citiesEn: ['Cortés (San Pedro Sula, Choloma, Puerto Cortés)', 'Yoro (El Progreso, Olanchito)'],
    departments: ['cortes', 'yoro'],
    color: '#0A1F33',
    descriptionEs: 'Atención especializada para el corredor industrial del Valle de Sula, Cortés y Yoro.',
    descriptionEn: 'Specialized wholesale service for the Sula Valley industrial hub, Cortés, and Yoro.',
  },
];

export const DEPARTMENT_NAMES: Record<string, string> = {
  'ocotepeque': 'Ocotepeque',
  'copan': 'Copán',
  'lempira': 'Lempira',
  'santa-barbara': 'Santa Bárbara',
  'intibuca': 'Intibucá',
  'cortes': 'Cortés',
  'yoro': 'Yoro',
  'atlantida': 'Atlántida',
  'islas-bahia': 'Islas de la Bahía',
  'colon': 'Colón',
  'gracias-a-dios': 'Gracias a Dios',
  'olancho': 'Olancho',
  'comayagua': 'Comayagua',
  'la-paz': 'La Paz',
  'francisco-morazan': 'Francisco Morazán (Tegucigalpa)',
  'el-paraiso': 'El Paraíso (Danlí)',
  'valle': 'Valle',
  'choluteca': 'Choluteca',
};
