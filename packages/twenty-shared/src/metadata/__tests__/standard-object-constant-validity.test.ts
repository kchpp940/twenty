import { STANDARD_OBJECTS } from '../constants/standard-object.constant';

describe('STANDARD_OBJECTS Company and Person field definitions validity', () => {
  const STANDARD_OBJECTS_TO_CHECK = ['company', 'person'] as const;

  describe('field definitions', () => {
    it('should have valid universalIdentifier format for all Company fields', () => {
      const companyFields = STANDARD_OBJECTS.company.fields;

      Object.entries(companyFields).forEach(([fieldName, fieldDef]) => {
        expect(fieldDef.universalIdentifier).toBeDefined();
        expect(typeof fieldDef.universalIdentifier).toBe('string');
        expect(fieldDef.universalIdentifier).toMatch(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        );
      });
    });

    it('should have valid universalIdentifier format for all Person fields', () => {
      const personFields = STANDARD_OBJECTS.person.fields;

      Object.entries(personFields).forEach(([fieldName, fieldDef]) => {
        expect(fieldDef.universalIdentifier).toBeDefined();
        expect(typeof fieldDef.universalIdentifier).toBe('string');
        expect(fieldDef.universalIdentifier).toMatch(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        );
      });
    });

    it('should have unique universalIdentifiers across all Company fields', () => {
      const companyFields = STANDARD_OBJECTS.company.fields;
      const identifiers = Object.values(companyFields).map(
        (f) => f.universalIdentifier,
      );
      const uniqueIdentifiers = new Set(identifiers);

      expect(uniqueIdentifiers.size).toBe(identifiers.length);
    });

    it('should have unique universalIdentifiers across all Person fields', () => {
      const personFields = STANDARD_OBJECTS.person.fields;
      const identifiers = Object.values(personFields).map(
        (f) => f.universalIdentifier,
      );
      const uniqueIdentifiers = new Set(identifiers);

      expect(uniqueIdentifiers.size).toBe(identifiers.length);
    });

    it('should have core fields defined for Company', () => {
      const companyFields = STANDARD_OBJECTS.company.fields;

      expect(companyFields.id).toBeDefined();
      expect(companyFields.name).toBeDefined();
      expect(companyFields.createdAt).toBeDefined();
      expect(companyFields.updatedAt).toBeDefined();
      expect(companyFields.domainName).toBeDefined();
    });

    it('should have core fields defined for Person', () => {
      const personFields = STANDARD_OBJECTS.person.fields;

      expect(personFields.id).toBeDefined();
      expect(personFields.name).toBeDefined();
      expect(personFields.createdAt).toBeDefined();
      expect(personFields.updatedAt).toBeDefined();
      expect(personFields.emails).toBeDefined();
    });
  });

  describe('viewFields validity', () => {
    it('should have all viewFields reference valid field names in Company views', () => {
      const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);
      const companyViews = STANDARD_OBJECTS.company.views;

      Object.entries(companyViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          Object.keys(viewDef.viewFields).forEach((viewFieldName) => {
            expect(companyFields).toContain(viewFieldName);
          });
        }
      });
    });

    it('should have all viewFields reference valid field names in Person views', () => {
      const personFields = Object.keys(STANDARD_OBJECTS.person.fields);
      const personViews = STANDARD_OBJECTS.person.views;

      Object.entries(personViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          Object.keys(viewDef.viewFields).forEach((viewFieldName) => {
            expect(personFields).toContain(viewFieldName);
          });
        }
      });
    });

    it('should have valid universalIdentifier format for Company viewFields', () => {
      const companyViews = STANDARD_OBJECTS.company.views;

      Object.entries(companyViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          Object.entries(viewDef.viewFields).forEach(
            ([fieldName, fieldDef]) => {
              expect(fieldDef.universalIdentifier).toBeDefined();
              expect(typeof fieldDef.universalIdentifier).toBe('string');
              expect(fieldDef.universalIdentifier).toMatch(
                /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
              );
            },
          );
        }
      });
    });

    it('should have valid universalIdentifier format for Person viewFields', () => {
      const personViews = STANDARD_OBJECTS.person.views;

      Object.entries(personViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          Object.entries(viewDef.viewFields).forEach(
            ([fieldName, fieldDef]) => {
              expect(fieldDef.universalIdentifier).toBeDefined();
              expect(typeof fieldDef.universalIdentifier).toBe('string');
              expect(fieldDef.universalIdentifier).toMatch(
                /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
              );
            },
          );
        }
      });
    });

    it('should have unique viewField universalIdentifiers within each Company view', () => {
      const companyViews = STANDARD_OBJECTS.company.views;

      Object.entries(companyViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          const identifiers = Object.values(viewDef.viewFields).map(
            (f) => f.universalIdentifier,
          );
          const uniqueIdentifiers = new Set(identifiers);

          expect(uniqueIdentifiers.size).toBe(identifiers.length);
        }
      });
    });

    it('should have unique viewField universalIdentifiers within each Person view', () => {
      const personViews = STANDARD_OBJECTS.person.views;

      Object.entries(personViews).forEach(([viewName, viewDef]) => {
        if (viewDef.viewFields) {
          const identifiers = Object.values(viewDef.viewFields).map(
            (f) => f.universalIdentifier,
          );
          const uniqueIdentifiers = new Set(identifiers);

          expect(uniqueIdentifiers.size).toBe(identifiers.length);
        }
      });
    });

    it('should have viewFieldGroups defined for Company record page view', () => {
      const companyRecordPageView =
        STANDARD_OBJECTS.company.views.companyRecordPageFields;

      expect(companyRecordPageView).toBeDefined();
      expect(companyRecordPageView.viewFieldGroups).toBeDefined();
      expect(companyRecordPageView.viewFieldGroups?.general).toBeDefined();
      expect(companyRecordPageView.viewFieldGroups?.system).toBeDefined();
    });

    it('should have viewFieldGroups defined for Person record page view', () => {
      const personRecordPageView =
        STANDARD_OBJECTS.person.views.personRecordPageFields;

      expect(personRecordPageView).toBeDefined();
      expect(personRecordPageView.viewFieldGroups).toBeDefined();
      expect(personRecordPageView.viewFieldGroups?.general).toBeDefined();
      expect(personRecordPageView.viewFieldGroups?.system).toBeDefined();
    });
  });

  describe('indexes validity', () => {
    it('should have valid universalIdentifier format for Company indexes', () => {
      const companyIndexes = STANDARD_OBJECTS.company.indexes;

      Object.entries(companyIndexes).forEach(([indexName, indexDef]) => {
        expect(indexDef.universalIdentifier).toBeDefined();
        expect(typeof indexDef.universalIdentifier).toBe('string');
        expect(indexDef.universalIdentifier).toMatch(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        );
      });
    });

    it('should have valid universalIdentifier format for Person indexes', () => {
      const personIndexes = STANDARD_OBJECTS.person.indexes;

      Object.entries(personIndexes).forEach(([indexName, indexDef]) => {
        expect(indexDef.universalIdentifier).toBeDefined();
        expect(typeof indexDef.universalIdentifier).toBe('string');
        expect(indexDef.universalIdentifier).toMatch(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
        );
      });
    });
  });
});
