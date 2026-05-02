import { FieldMetadataType } from './FieldMetadataType';

export const DISPLAYABLE_FIELD_METADATA_TYPES = [
  FieldMetadataType.ACTOR,
  FieldMetadataType.ADDRESS,
  FieldMetadataType.ARRAY,
  FieldMetadataType.BOOLEAN,
  FieldMetadataType.CURRENCY,
  FieldMetadataType.DATE,
  FieldMetadataType.DATE_TIME,
  FieldMetadataType.EMAILS,
  FieldMetadataType.FILES,
  FieldMetadataType.FULL_NAME,
  FieldMetadataType.LINKS,
  FieldMetadataType.MORPH_RELATION,
  FieldMetadataType.MULTI_SELECT,
  FieldMetadataType.NUMBER,
  FieldMetadataType.NUMERIC,
  FieldMetadataType.PHONES,
  FieldMetadataType.RATING,
  FieldMetadataType.RAW_JSON,
  FieldMetadataType.RELATION,
  FieldMetadataType.RICH_TEXT,
  FieldMetadataType.SELECT,
  FieldMetadataType.TEXT,
  FieldMetadataType.UUID,
] as const;

export const FILTERABLE_FIELD_METADATA_TYPES = [
  FieldMetadataType.ACTOR,
  FieldMetadataType.ADDRESS,
  FieldMetadataType.ARRAY,
  FieldMetadataType.BOOLEAN,
  FieldMetadataType.CURRENCY,
  FieldMetadataType.DATE,
  FieldMetadataType.DATE_TIME,
  FieldMetadataType.EMAILS,
  FieldMetadataType.FULL_NAME,
  FieldMetadataType.LINKS,
  FieldMetadataType.MULTI_SELECT,
  FieldMetadataType.NUMBER,
  FieldMetadataType.NUMERIC,
  FieldMetadataType.PHONES,
  FieldMetadataType.RATING,
  FieldMetadataType.RELATION,
  FieldMetadataType.SELECT,
  FieldMetadataType.TEXT,
  FieldMetadataType.UUID,
] as const;

export const RAW_JSON_FILTERABLE_FIELD_METADATA_TYPES = [
  FieldMetadataType.RAW_JSON,
] as const;

export const SORTABLE_FIELD_METADATA_TYPES = [
  FieldMetadataType.ACTOR,
  FieldMetadataType.BOOLEAN,
  FieldMetadataType.CURRENCY,
  FieldMetadataType.DATE,
  FieldMetadataType.DATE_TIME,
  FieldMetadataType.EMAILS,
  FieldMetadataType.FULL_NAME,
  FieldMetadataType.LINKS,
  FieldMetadataType.NUMBER,
  FieldMetadataType.NUMERIC,
  FieldMetadataType.PHONES,
  FieldMetadataType.RATING,
  FieldMetadataType.SELECT,
  FieldMetadataType.TEXT,
  FieldMetadataType.UUID,
] as const;

export type DisplayableFieldMetadataType =
  (typeof DISPLAYABLE_FIELD_METADATA_TYPES)[number];

export type FilterableFieldMetadataType =
  (typeof FILTERABLE_FIELD_METADATA_TYPES)[number];

export type SortableFieldMetadataType =
  (typeof SORTABLE_FIELD_METADATA_TYPES)[number];
