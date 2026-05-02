import { msg, t } from '@lingui/core/macro';

import {
  FieldMetadataType,
  isFieldMetadataTypeDisplayable,
  RelationType,
} from 'twenty-shared/types';

import { UniversalFlatFieldMetadata } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-field-metadata.type';

const HIDDEN_SYSTEM_FIELD_NAMES = new Set(['id', 'searchVector', 'position']);

export const validateFieldMetadataForViewField = (
  flatFieldMetadata: UniversalFlatFieldMetadata,
): { isValid: boolean; errorMessage?: string; userFriendlyMessage?: string } => {
  if (!flatFieldMetadata.isActive) {
    return {
      isValid: false,
      errorMessage: t`Field is not active`,
      userFriendlyMessage: msg`Field is not active`,
    };
  }

  if (
    flatFieldMetadata.isSystem &&
    HIDDEN_SYSTEM_FIELD_NAMES.has(flatFieldMetadata.name)
  ) {
    return {
      isValid: false,
      errorMessage: t`Field is a hidden system field`,
      userFriendlyMessage: msg`Field is a hidden system field`,
    };
  }

  if (!isFieldMetadataTypeDisplayable(flatFieldMetadata.type)) {
    return {
      isValid: false,
      errorMessage: t`Field type ${flatFieldMetadata.type} is not displayable`,
      userFriendlyMessage: msg`Field type is not displayable`,
    };
  }

  if (
    flatFieldMetadata.type === FieldMetadataType.RELATION &&
    flatFieldMetadata.universalSettings?.relationType !== RelationType.MANY_TO_ONE
  ) {
    return {
      isValid: false,
      errorMessage: t`Relation field type ${flatFieldMetadata.universalSettings?.relationType} is not supported for view fields`,
      userFriendlyMessage: msg`Relation field type is not supported for view fields`,
    };
  }

  return { isValid: true };
};
