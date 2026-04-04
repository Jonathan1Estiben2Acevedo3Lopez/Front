import type {
  CityOption,
  DocumentTypeOption,
  LocalityOption,
  PatientRegisterCatalogDataSource,
} from '@/content/types';

const documentTypes: DocumentTypeOption[] = [
  {
    code: 'CC',
    id: 'document-cc',
    label: 'C\u00E9dula de ciudadan\u00EDa',
  },
  {
    code: 'TI',
    id: 'document-ti',
    label: 'Tarjeta de identidad',
  },
];

const cities: CityOption[] = [
  {
    id: 'city-bogota',
    label: 'Bogot\u00E1',
  },
  {
    id: 'city-medellin',
    label: 'Medell\u00EDn',
  },
  {
    id: 'city-cali',
    label: 'Cali',
  },
  {
    id: 'city-barranquilla',
    label: 'Barranquilla',
  },
  {
    id: 'city-pereira',
    label: 'Pereira',
  },
];

const localities: LocalityOption[] = [
  {
    cityId: 'city-bogota',
    id: 'locality-bogota-suba',
    label: 'Suba',
  },
  {
    cityId: 'city-bogota',
    id: 'locality-bogota-usaquen',
    label: 'Usaqu\u00E9n',
  },
  {
    cityId: 'city-bogota',
    id: 'locality-bogota-kennedy',
    label: 'Kennedy',
  },
  {
    cityId: 'city-medellin',
    id: 'locality-medellin-poblado',
    label: 'El Poblado',
  },
  {
    cityId: 'city-medellin',
    id: 'locality-medellin-laureles',
    label: 'Laureles',
  },
  {
    cityId: 'city-medellin',
    id: 'locality-medellin-belen',
    label: 'Bel\u00E9n',
  },
  {
    cityId: 'city-cali',
    id: 'locality-cali-comuna-2',
    label: 'Comuna 2',
  },
  {
    cityId: 'city-cali',
    id: 'locality-cali-comuna-17',
    label: 'Comuna 17',
  },
  {
    cityId: 'city-cali',
    id: 'locality-cali-comuna-22',
    label: 'Comuna 22',
  },
  {
    cityId: 'city-barranquilla',
    id: 'locality-barranquilla-riomar',
    label: 'Riomar',
  },
  {
    cityId: 'city-barranquilla',
    id: 'locality-barranquilla-norte-centro-historico',
    label: 'Norte-Centro Historico',
  },
  {
    cityId: 'city-barranquilla',
    id: 'locality-barranquilla-metropolitana',
    label: 'Metropolitana',
  },
  {
    cityId: 'city-pereira',
    id: 'locality-pereira-centro',
    label: 'Comuna Centro',
  },
  {
    cityId: 'city-pereira',
    id: 'locality-pereira-cuba',
    label: 'Cuba',
  },
  {
    cityId: 'city-pereira',
    id: 'locality-pereira-poblado',
    label: 'Poblado I',
  },
];

export const patientRegisterCatalogDataSource: PatientRegisterCatalogDataSource = {
  getCities() {
    return cities;
  },
  getDocumentTypes() {
    return documentTypes;
  },
  getLocalitiesByCity(cityId: string) {
    return localities.filter((locality) => locality.cityId === cityId);
  },
};
