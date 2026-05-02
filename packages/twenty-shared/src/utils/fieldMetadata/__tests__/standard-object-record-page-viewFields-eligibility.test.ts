import { FieldMetadataType } from '@/types';
import { isFieldMetadataEligibleForFieldsWidget } from '@/utils/fieldMetadata/isFieldMetadataEligibleForFieldsWidget';
import { STANDARD_OBJECTS } from '@/metadata/constants/standard-object.constant';

describe('Standard Object Record Page viewFields eligibility for Fields Widget', () => {
  const buildFieldMetadataMock = (
    fieldName: string,
    isLabelIdentifier: boolean = false,
  ) => {
    const fieldTypeMocks: Record<string, FieldMetadataType> = {
      id: FieldMetadataType.UUID,
      createdAt: FieldMetadataType.DATE_TIME,
      updatedAt: FieldMetadataType.DATE_TIME,
      deletedAt: FieldMetadataType.DATE_TIME,
      position: FieldMetadataType.POSITION,
      searchVector: FieldMetadataType.TS_VECTOR,
      name: FieldMetadataType.TEXT,
      domainName: FieldMetadataType.TEXT,
      address: FieldMetadataType.ADDRESS,
      employees: FieldMetadataType.NUMBER,
      linkedinLink: FieldMetadataType.LINKS,
      xLink: FieldMetadataType.LINKS,
      annualRecurringRevenue: FieldMetadataType.CURRENCY,
      idealCustomerProfile: FieldMetadataType.BOOLEAN,
      emails: FieldMetadataType.EMAILS,
      jobTitle: FieldMetadataType.TEXT,
      phones: FieldMetadataType.PHONES,
      city: FieldMetadataType.TEXT,
      avatarUrl: FieldMetadataType.TEXT,
      avatarFile: FieldMetadataType.FILES,
      accountOwner: FieldMetadataType.RELATION,
      people: FieldMetadataType.RELATION,
      company: FieldMetadataType.RELATION,
      pointOfContactForOpportunities: FieldMetadataType.RELATION,
      taskTargets: FieldMetadataType.RELATION,
      noteTargets: FieldMetadataType.RELATION,
      opportunities: FieldMetadataType.RELATION,
      attachments: FieldMetadataType.RELATION,
      timelineActivities: FieldMetadataType.RELATION,
      messageParticipants: FieldMetadataType.RELATION,
      calendarEventParticipants: FieldMetadataType.RELATION,
      createdBy: FieldMetadataType.ACTOR,
      updatedBy: FieldMetadataType.ACTOR,
    };

    return {
      fieldName,
      fieldType: fieldTypeMocks[fieldName] || FieldMetadataType.TEXT,
      isLabelIdentifierField: isLabelIdentifier,
    };
  };

  describe('Company record page viewFields', () => {
    const companyRecordPageView =
      STANDARD_OBJECTS.company.views.companyRecordPageFields;
    const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);

    it('should have all viewFields defined in company fields', () => {
      const viewFieldNames = Object.keys(companyRecordPageView.viewFields);

      viewFieldNames.forEach((viewFieldName) => {
        expect(companyFields).toContain(viewFieldName);
      });
    });

    it('should not include deletedAt in Company record page viewFields', () => {
      const viewFieldNames = Object.keys(companyRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('deletedAt');
    });

    it('should not include position in Company record page viewFields', () => {
      const viewFieldNames = Object.keys(companyRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('position');
    });

    it('should not include searchVector in Company record page viewFields', () => {
      const viewFieldNames = Object.keys(companyRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('searchVector');
    });

    it('should verify each viewField would be eligible for Fields Widget (except label identifier)', () => {
      const viewFieldNames = Object.keys(companyRecordPageView.viewFields);
      const labelIdentifierField = 'name';

      viewFieldNames.forEach((viewFieldName) => {
        const isLabelIdentifier = viewFieldName === labelIdentifierField;
        const mockField = buildFieldMetadataMock(viewFieldName, isLabelIdentifier);
        const isEligible = isFieldMetadataEligibleForFieldsWidget(mockField);

        if (isLabelIdentifier) {
          expect(isEligible).toBe(false);
        } else {
          expect(isEligible).toBe(true);
        }
      });
    });
  });

  describe('Person record page viewFields', () => {
    const personRecordPageView =
      STANDARD_OBJECTS.person.views.personRecordPageFields;
    const personFields = Object.keys(STANDARD_OBJECTS.person.fields);

    it('should have all viewFields defined in person fields', () => {
      const viewFieldNames = Object.keys(personRecordPageView.viewFields);

      viewFieldNames.forEach((viewFieldName) => {
        expect(personFields).toContain(viewFieldName);
      });
    });

    it('should not include deletedAt in Person record page viewFields', () => {
      const viewFieldNames = Object.keys(personRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('deletedAt');
    });

    it('should not include position in Person record page viewFields', () => {
      const viewFieldNames = Object.keys(personRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('position');
    });

    it('should not include searchVector in Person record page viewFields', () => {
      const viewFieldNames = Object.keys(personRecordPageView.viewFields);

      expect(viewFieldNames).not.toContain('searchVector');
    });

    it('should verify each viewField would be eligible for Fields Widget (except label identifier)', () => {
      const viewFieldNames = Object.keys(personRecordPageView.viewFields);
      const labelIdentifierField = 'name';

      viewFieldNames.forEach((viewFieldName) => {
        const isLabelIdentifier = viewFieldName === labelIdentifierField;
        const mockField = buildFieldMetadataMock(viewFieldName, isLabelIdentifier);
        const isEligible = isFieldMetadataEligibleForFieldsWidget(mockField);

        if (isLabelIdentifier) {
          expect(isEligible).toBe(false);
        } else {
          expect(isEligible).toBe(true);
        }
      });
    });
  });

  describe('Cross-object viewField consistency', () => {
    it('should have createdAt and updatedAt in both Company and Person record pages', () => {
      const companyViewFields = Object.keys(
        STANDARD_OBJECTS.company.views.companyRecordPageFields.viewFields,
      );
      const personViewFields = Object.keys(
        STANDARD_OBJECTS.person.views.personRecordPageFields.viewFields,
      );

      expect(companyViewFields).toContain('createdAt');
      expect(companyViewFields).toContain('updatedAt');
      expect(personViewFields).toContain('createdAt');
      expect(personViewFields).toContain('updatedAt');
    });

    it('should have createdBy and updatedBy in both Company and Person record pages', () => {
      const companyViewFields = Object.keys(
        STANDARD_OBJECTS.company.views.companyRecordPageFields.viewFields,
      );
      const personViewFields = Object.keys(
        STANDARD_OBJECTS.person.views.personRecordPageFields.viewFields,
      );

      expect(companyViewFields).toContain('createdBy');
      expect(companyViewFields).toContain('updatedBy');
      expect(personViewFields).toContain('createdBy');
      expect(personViewFields).toContain('updatedBy');
    });
  });
});
