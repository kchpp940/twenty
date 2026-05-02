import { filterSortableFieldMetadataItems } from '@/object-metadata/utils/filterSortableFieldMetadataItems';
import { FieldMetadataType, RelationType } from '~/generated-metadata/graphql';

describe('filterSortableFieldMetadataItems boundary conditions', () => {
  describe('Inactive (dynamic) fields should not be sortable', () => {
    it('should NOT allow inactive TEXT field', () => {
      const field = {
        type: FieldMetadataType.TEXT,
        isSystem: false,
        isActive: false,
        name: 'inactiveTextField',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow inactive NUMBER field', () => {
      const field = {
        type: FieldMetadataType.NUMBER,
        isSystem: false,
        isActive: false,
        name: 'inactiveNumberField',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow inactive DATE_TIME field', () => {
      const field = {
        type: FieldMetadataType.DATE_TIME,
        isSystem: false,
        isActive: false,
        name: 'inactiveDateTimeField',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow inactive MANY_TO_ONE relation field', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: false,
        name: 'inactiveRelationField',
        relation: {
          type: RelationType.MANY_TO_ONE,
        },
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow inactive field even when isActive is null', () => {
      const field = {
        type: FieldMetadataType.TEXT,
        isSystem: false,
        isActive: null,
        name: 'nullActiveField',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });
  });

  describe('Hidden system fields should not be sortable', () => {
    it('should NOT allow id field (hidden system field)', () => {
      const field = {
        type: FieldMetadataType.UUID,
        isSystem: true,
        isActive: true,
        name: 'id',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow searchVector field (hidden system field)', () => {
      const field = {
        type: FieldMetadataType.TS_VECTOR,
        isSystem: true,
        isActive: true,
        name: 'searchVector',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow position field (hidden system field)', () => {
      const field = {
        type: FieldMetadataType.POSITION,
        isSystem: true,
        isActive: true,
        name: 'position',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should allow createdAt field (visible system field)', () => {
      const field = {
        type: FieldMetadataType.DATE_TIME,
        isSystem: true,
        isActive: true,
        name: 'createdAt',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });

    it('should allow updatedAt field (visible system field)', () => {
      const field = {
        type: FieldMetadataType.DATE_TIME,
        isSystem: true,
        isActive: true,
        name: 'updatedAt',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });

    it('should allow deletedAt field (visible system field)', () => {
      const field = {
        type: FieldMetadataType.DATE_TIME,
        isSystem: true,
        isActive: true,
        name: 'deletedAt',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });

    it('should allow createdBy field (visible system field)', () => {
      const field = {
        type: FieldMetadataType.ACTOR,
        isSystem: true,
        isActive: true,
        name: 'createdBy',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });

    it('should allow updatedBy field (visible system field)', () => {
      const field = {
        type: FieldMetadataType.ACTOR,
        isSystem: true,
        isActive: true,
        name: 'updatedBy',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });
  });

  describe('Combined exclusion scenarios', () => {
    it('should handle inactive AND system hidden field correctly', () => {
      const field = {
        type: FieldMetadataType.UUID,
        isSystem: true,
        isActive: false,
        name: 'id',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should handle inactive AND ONE_TO_MANY relation field correctly', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: false,
        name: 'oneToManyField',
        relation: {
          type: RelationType.ONE_TO_MANY,
        },
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should handle system hidden AND unsortable type field correctly', () => {
      const field = {
        type: FieldMetadataType.RICH_TEXT,
        isSystem: true,
        isActive: true,
        name: 'id',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });
  });

  describe('All sortable field types should work when active and not hidden', () => {
    const sortableTypes = [
      FieldMetadataType.DATE_TIME,
      FieldMetadataType.DATE,
      FieldMetadataType.NUMBER,
      FieldMetadataType.TEXT,
      FieldMetadataType.BOOLEAN,
      FieldMetadataType.SELECT,
      FieldMetadataType.EMAILS,
      FieldMetadataType.FULL_NAME,
      FieldMetadataType.RATING,
      FieldMetadataType.CURRENCY,
      FieldMetadataType.ACTOR,
      FieldMetadataType.LINKS,
      FieldMetadataType.PHONES,
    ];

    sortableTypes.forEach((type) => {
      it(`should allow ${type} field type when active and not hidden`, () => {
        const field = {
          type,
          isSystem: false,
          isActive: true,
          name: 'validField',
        };

        expect(filterSortableFieldMetadataItems(field)).toBe(true);
      });
    });
  });

  describe('Unsortable field types should be rejected', () => {
    const unsortableTypes = [
      FieldMetadataType.RICH_TEXT,
      FieldMetadataType.TS_VECTOR,
      FieldMetadataType.POSITION,
      FieldMetadataType.MORPH_RELATION,
      FieldMetadataType.MULTI_SELECT,
      FieldMetadataType.ADDRESS,
      FieldMetadataType.ARRAY,
      FieldMetadataType.UUID,
      FieldMetadataType.RAW_JSON,
      FieldMetadataType.FILES,
      FieldMetadataType.NUMERIC,
    ];

    unsortableTypes.forEach((type) => {
      it(`should NOT allow ${type} field type even when active and not hidden`, () => {
        const field = {
          type,
          isSystem: false,
          isActive: true,
          name: 'unsortableField',
        };

        expect(filterSortableFieldMetadataItems(field)).toBe(false);
      });
    });
  });

  describe('Relation field edge cases', () => {
    it('should NOT allow ONE_TO_MANY relation even when active and not hidden', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: true,
        name: 'oneToManyRelation',
        relation: {
          type: RelationType.ONE_TO_MANY,
        },
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow ONE_TO_ONE relation even when active and not hidden', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: true,
        name: 'oneToOneRelation',
        relation: {
          type: RelationType.ONE_TO_ONE,
        },
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow relation field without relation property', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: true,
        name: 'relationWithoutProperty',
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should NOT allow relation field with null relation property', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: true,
        name: 'relationWithNull',
        relation: null,
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(false);
    });

    it('should allow MANY_TO_ONE relation when active and not hidden', () => {
      const field = {
        type: FieldMetadataType.RELATION,
        isSystem: false,
        isActive: true,
        name: 'manyToOneRelation',
        relation: {
          type: RelationType.MANY_TO_ONE,
        },
      };

      expect(filterSortableFieldMetadataItems(field)).toBe(true);
    });
  });
});
