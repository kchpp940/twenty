import {
  DISPLAYABLE_FIELD_METADATA_TYPES,
  FieldMetadataType,
} from '@/types';

export const isFieldMetadataTypeDisplayable = (
  fieldType: FieldMetadataType,
): boolean => {
  return (DISPLAYABLE_FIELD_METADATA_TYPES as readonly FieldMetadataType[]).includes(
    fieldType,
  );
};
