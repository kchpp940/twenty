import {
  FieldMetadataType,
  SORTABLE_FIELD_METADATA_TYPES,
} from '@/types';

export const isFieldMetadataTypeSortable = (
  fieldType: FieldMetadataType,
): boolean => {
  return (SORTABLE_FIELD_METADATA_TYPES as readonly FieldMetadataType[]).includes(
    fieldType,
  );
};
