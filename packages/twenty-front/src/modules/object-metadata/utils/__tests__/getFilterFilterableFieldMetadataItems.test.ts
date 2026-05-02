import { getFilterFilterableFieldMetadataItems } from '@/object-metadata/utils/getFilterFilterableFieldMetadataItems';
import { FieldMetadataType, RelationType } from '~/generated-metadata/graphql';

describe('getFilterFilterableFieldMetadataItems', () => {
  const filterFn = getFilterFilterableFieldMetadataItems({
    isJsonFilterEnabled: false,
  });

  const filterFnWithJsonEnabled = getFilterFilterableFieldMetadataItems({
    isJsonFilterEnabled: true,
  });

  it('should allow TEXT field type', () => {
    const field = {
      type: FieldMetadataType.TEXT,
      isSystem: false,
      isActive: true,
      name: 'text',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow NUMBER field type', () => {
    const field = {
      type: FieldMetadataType.NUMBER,
      isSystem: false,
      isActive: true,
      name: 'number',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow DATE_TIME field type', () => {
    const field = {
      type: FieldMetadataType.DATE_TIME,
      isSystem: false,
      isActive: true,
      name: 'dateTime',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow MANY_TO_ONE relation field type', () => {
    const field = {
      type: FieldMetadataType.RELATION,
      isSystem: false,
      isActive: true,
      name: 'relation',
      relation: {
        type: RelationType.MANY_TO_ONE,
      },
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should NOT allow ONE_TO_MANY relation field type', () => {
    const field = {
      type: FieldMetadataType.RELATION,
      isSystem: false,
      isActive: true,
      name: 'relation',
      relation: {
        type: RelationType.ONE_TO_MANY,
      },
    };

    expect(filterFn(field)).toBe(false);
  });

  it('should NOT allow RELATION field without relation property', () => {
    const field = {
      type: FieldMetadataType.RELATION,
      isSystem: false,
      isActive: true,
      name: 'relation',
    };

    expect(filterFn(field)).toBe(false);
  });

  it('should NOT allow system fields EXCEPT id field', () => {
    const systemField = {
      type: FieldMetadataType.TEXT,
      isSystem: true,
      isActive: true,
      name: 'createdAt',
    };

    expect(filterFn(systemField)).toBe(false);

    const idField = {
      type: FieldMetadataType.UUID,
      isSystem: true,
      isActive: true,
      name: 'id',
    };

    expect(filterFn(idField)).toBe(true);
  });

  it('should NOT allow inactive fields', () => {
    const field = {
      type: FieldMetadataType.TEXT,
      isSystem: false,
      isActive: false,
      name: 'text',
    };

    expect(filterFn(field)).toBe(false);
  });

  it('should NOT allow non-filterable field types like RICH_TEXT', () => {
    const field = {
      type: FieldMetadataType.RICH_TEXT,
      isSystem: false,
      isActive: true,
      name: 'richText',
    };

    expect(filterFn(field)).toBe(false);
  });

  it('should NOT allow TS_VECTOR field type', () => {
    const field = {
      type: FieldMetadataType.TS_VECTOR,
      isSystem: false,
      isActive: true,
      name: 'tsVector',
    };

    expect(filterFn(field)).toBe(false);
  });

  it('should allow workflow relation fields even if ONE_TO_MANY', () => {
    const workflowField = {
      type: FieldMetadataType.RELATION,
      isSystem: false,
      isActive: true,
      name: 'workflow',
      relation: {
        type: RelationType.ONE_TO_MANY,
      },
    };

    expect(filterFn(workflowField)).toBe(true);

    const workflowVersionField = {
      type: FieldMetadataType.RELATION,
      isSystem: false,
      isActive: true,
      name: 'workflowVersion',
      relation: {
        type: RelationType.ONE_TO_MANY,
      },
    };

    expect(filterFn(workflowVersionField)).toBe(true);
  });

  it('should allow RAW_JSON field only when isJsonFilterEnabled is true', () => {
    const rawJsonField = {
      type: FieldMetadataType.RAW_JSON,
      isSystem: false,
      isActive: true,
      name: 'rawJson',
    };

    expect(filterFn(rawJsonField)).toBe(false);
    expect(filterFnWithJsonEnabled(rawJsonField)).toBe(true);
  });

  it('should allow SELECT field type', () => {
    const field = {
      type: FieldMetadataType.SELECT,
      isSystem: false,
      isActive: true,
      name: 'select',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow MULTI_SELECT field type', () => {
    const field = {
      type: FieldMetadataType.MULTI_SELECT,
      isSystem: false,
      isActive: true,
      name: 'multiSelect',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow CURRENCY field type', () => {
    const field = {
      type: FieldMetadataType.CURRENCY,
      isSystem: false,
      isActive: true,
      name: 'currency',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow FULL_NAME field type', () => {
    const field = {
      type: FieldMetadataType.FULL_NAME,
      isSystem: false,
      isActive: true,
      name: 'fullName',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow ADDRESS field type', () => {
    const field = {
      type: FieldMetadataType.ADDRESS,
      isSystem: false,
      isActive: true,
      name: 'address',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow LINKS field type', () => {
    const field = {
      type: FieldMetadataType.LINKS,
      isSystem: false,
      isActive: true,
      name: 'links',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow ACTOR field type', () => {
    const field = {
      type: FieldMetadataType.ACTOR,
      isSystem: false,
      isActive: true,
      name: 'actor',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow PHONES field type', () => {
    const field = {
      type: FieldMetadataType.PHONES,
      isSystem: false,
      isActive: true,
      name: 'phones',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow EMAILS field type', () => {
    const field = {
      type: FieldMetadataType.EMAILS,
      isSystem: false,
      isActive: true,
      name: 'emails',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow ARRAY field type', () => {
    const field = {
      type: FieldMetadataType.ARRAY,
      isSystem: false,
      isActive: true,
      name: 'array',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow UUID field type', () => {
    const field = {
      type: FieldMetadataType.UUID,
      isSystem: false,
      isActive: true,
      name: 'uuid',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow FILES field type', () => {
    const field = {
      type: FieldMetadataType.FILES,
      isSystem: false,
      isActive: true,
      name: 'files',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow RATING field type', () => {
    const field = {
      type: FieldMetadataType.RATING,
      isSystem: false,
      isActive: true,
      name: 'rating',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow BOOLEAN field type', () => {
    const field = {
      type: FieldMetadataType.BOOLEAN,
      isSystem: false,
      isActive: true,
      name: 'boolean',
    };

    expect(filterFn(field)).toBe(true);
  });

  it('should allow DATE field type', () => {
    const field = {
      type: FieldMetadataType.DATE,
      isSystem: false,
      isActive: true,
      name: 'date',
    };

    expect(filterFn(field)).toBe(true);
  });
});
