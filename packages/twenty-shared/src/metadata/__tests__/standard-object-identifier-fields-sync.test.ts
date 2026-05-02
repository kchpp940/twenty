import { STANDARD_OBJECTS } from '../constants/standard-object.constant';
import { DEFAULT_LABEL_IDENTIFIER_FIELD_NAME } from '../check-if-field-is-label-identifier.util';

describe('standard-object-identifier-fields-sync', () => {
  describe('DEFAULT_LABEL_IDENTIFIER_FIELD_NAME', () => {
    it('should exist in STANDARD_OBJECTS.company.fields', () => {
      const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);

      expect(companyFields).toContain(DEFAULT_LABEL_IDENTIFIER_FIELD_NAME);
    });

    it('should exist in STANDARD_OBJECTS.person.fields', () => {
      const personFields = Object.keys(STANDARD_OBJECTS.person.fields);

      expect(personFields).toContain(DEFAULT_LABEL_IDENTIFIER_FIELD_NAME);
    });
  });

  describe('viewFields keys should exist in corresponding fields', () => {
    it('allCompanies viewFields keys should exist in company.fields', () => {
      const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);
      const allCompaniesViewFields = Object.keys(
        STANDARD_OBJECTS.company.views.allCompanies.viewFields,
      );

      allCompaniesViewFields.forEach((viewFieldKey) => {
        expect(companyFields).toContain(viewFieldKey);
      });
    });

    it('companyRecordPageFields viewFields keys should exist in company.fields', () => {
      const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);
      const companyRecordPageViewFields = Object.keys(
        STANDARD_OBJECTS.company.views.companyRecordPageFields.viewFields,
      );

      companyRecordPageViewFields.forEach((viewFieldKey) => {
        expect(companyFields).toContain(viewFieldKey);
      });
    });

    it('allPeople viewFields keys should exist in person.fields', () => {
      const personFields = Object.keys(STANDARD_OBJECTS.person.fields);
      const allPeopleViewFields = Object.keys(
        STANDARD_OBJECTS.person.views.allPeople.viewFields,
      );

      allPeopleViewFields.forEach((viewFieldKey) => {
        expect(personFields).toContain(viewFieldKey);
      });
    });

    it('personRecordPageFields viewFields keys should exist in person.fields', () => {
      const personFields = Object.keys(STANDARD_OBJECTS.person.fields);
      const personRecordPageViewFields = Object.keys(
        STANDARD_OBJECTS.person.views.personRecordPageFields.viewFields,
      );

      personRecordPageViewFields.forEach((viewFieldKey) => {
        expect(personFields).toContain(viewFieldKey);
      });
    });
  });
});
