import {
  FILTERABLE_FIELD_METADATA_TYPES,
  FieldMetadataType,
  RAW_JSON_FILTERABLE_FIELD_METADATA_TYPES,
} from '@/types';

export const isFieldMetadataTypeFilterable = (
  fieldType: FieldMetadataType,
  options?: { isJsonFilterEnabled?: boolean },
): boolean => {
  const isBaseFilterable = (FILTERABLE_FIELD_METADATA_TYPES as readonly FieldMetadataType[]).includes(
    fieldType,
  );

  if (options?.isJsonFilterEnabled) {
    return (
      isBaseFilterable ||
      (RAW_JSON_FILTERABLE_FIELD_METADATA_TYPES as readonly FieldMetadataType[]).includes(
        fieldType,
      )
    );
  }

  return isBaseFilterable;
};
