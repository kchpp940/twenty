import { FieldMetadataType } from '@/types';
import { isFieldMetadataEligibleForFieldsWidget } from '@/utils/fieldMetadata/isFieldMetadataEligibleForFieldsWidget';

describe('isFieldMetadataEligibleForFieldsWidget boundary conditions', () => {
  describe('Field type exclusions', () => {
    it('should exclude TS_VECTOR field type regardless of field name', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'anyFieldName',
          fieldType: FieldMetadataType.TS_VECTOR,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'searchVector',
          fieldType: FieldMetadataType.TS_VECTOR,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'searchVector',
          fieldType: FieldMetadataType.TS_VECTOR,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });

    it('should exclude POSITION field type regardless of field name', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'anyFieldName',
          fieldType: FieldMetadataType.POSITION,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'position',
          fieldType: FieldMetadataType.POSITION,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'position',
          fieldType: FieldMetadataType.POSITION,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });
  });

  describe('Field name exclusions', () => {
    it('should exclude deletedAt field regardless of type (except it would be excluded anyway due to type priority)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'deletedAt',
          fieldType: FieldMetadataType.DATE_TIME,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'deletedAt',
          fieldType: FieldMetadataType.DATE_TIME,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });

    it('should exclude id field when not a label identifier', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'id',
          fieldType: FieldMetadataType.UUID,
          isLabelIdentifierField: false,
        }),
      ).toBe(false);
    });

    it('should exclude id field even when it is a label identifier', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'id',
          fieldType: FieldMetadataType.UUID,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });
  });

  describe('Label identifier exclusions', () => {
    it('should exclude any field that is a label identifier', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'name',
          fieldType: FieldMetadataType.TEXT,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'title',
          fieldType: FieldMetadataType.TEXT,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);

      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'domainName',
          fieldType: FieldMetadataType.TEXT,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });
  });

  describe('Included field types', () => {
    const eligibleFieldTypes = [
      { type: FieldMetadataType.TEXT, name: 'TEXT' },
      { type: FieldMetadataType.NUMBER, name: 'NUMBER' },
      { type: FieldMetadataType.NUMERIC, name: 'NUMERIC' },
      { type: FieldMetadataType.BOOLEAN, name: 'BOOLEAN' },
      { type: FieldMetadataType.DATE, name: 'DATE' },
      { type: FieldMetadataType.DATE_TIME, name: 'DATE_TIME' },
      { type: FieldMetadataType.CURRENCY, name: 'CURRENCY' },
      { type: FieldMetadataType.SELECT, name: 'SELECT' },
      { type: FieldMetadataType.MULTI_SELECT, name: 'MULTI_SELECT' },
      { type: FieldMetadataType.RATING, name: 'RATING' },
      { type: FieldMetadataType.ADDRESS, name: 'ADDRESS' },
      { type: FieldMetadataType.LINKS, name: 'LINKS' },
      { type: FieldMetadataType.EMAILS, name: 'EMAILS' },
      { type: FieldMetadataType.PHONES, name: 'PHONES' },
      { type: FieldMetadataType.FULL_NAME, name: 'FULL_NAME' },
      { type: FieldMetadataType.ACTOR, name: 'ACTOR' },
      { type: FieldMetadataType.RELATION, name: 'RELATION' },
      { type: FieldMetadataType.MORPH_RELATION, name: 'MORPH_RELATION' },
      { type: FieldMetadataType.RAW_JSON, name: 'RAW_JSON' },
      { type: FieldMetadataType.RICH_TEXT, name: 'RICH_TEXT' },
      { type: FieldMetadataType.UUID, name: 'UUID' },
      { type: FieldMetadataType.ARRAY, name: 'ARRAY' },
      { type: FieldMetadataType.FILES, name: 'FILES' },
    ];

    eligibleFieldTypes.forEach(({ type, name }) => {
      it(`should include ${name} field type when not excluded by other conditions`, () => {
        expect(
          isFieldMetadataEligibleForFieldsWidget({
            fieldName: 'someField',
            fieldType: type,
            isLabelIdentifierField: false,
          }),
        ).toBe(true);
      });
    });
  });

  describe('Combined exclusion scenarios', () => {
    it('should handle multiple exclusion conditions correctly (deletedAt + label identifier)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'deletedAt',
          fieldType: FieldMetadataType.DATE_TIME,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });

    it('should handle multiple exclusion conditions correctly (TS_VECTOR + label identifier)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'someField',
          fieldType: FieldMetadataType.TS_VECTOR,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });

    it('should handle multiple exclusion conditions correctly (POSITION + label identifier)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'someField',
          fieldType: FieldMetadataType.POSITION,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });

    it('should handle multiple exclusion conditions correctly (id + label identifier)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'id',
          fieldType: FieldMetadataType.UUID,
          isLabelIdentifierField: true,
        }),
      ).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should allow createdAt field (common system field that should be visible)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'createdAt',
          fieldType: FieldMetadataType.DATE_TIME,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow updatedAt field (common system field that should be visible)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'updatedAt',
          fieldType: FieldMetadataType.DATE_TIME,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow createdBy field (actor type field)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'createdBy',
          fieldType: FieldMetadataType.ACTOR,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow updatedBy field (actor type field)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'updatedBy',
          fieldType: FieldMetadataType.ACTOR,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow relation fields like company', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'company',
          fieldType: FieldMetadataType.RELATION,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow relation fields like accountOwner', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'accountOwner',
          fieldType: FieldMetadataType.RELATION,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow emails field (composite field)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'emails',
          fieldType: FieldMetadataType.EMAILS,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow phones field (composite field)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'phones',
          fieldType: FieldMetadataType.PHONES,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow linkedinLink field (links type)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'linkedinLink',
          fieldType: FieldMetadataType.LINKS,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });

    it('should allow address field (composite field)', () => {
      expect(
        isFieldMetadataEligibleForFieldsWidget({
          fieldName: 'address',
          fieldType: FieldMetadataType.ADDRESS,
          isLabelIdentifierField: false,
        }),
      ).toBe(true);
    });
  });
});
