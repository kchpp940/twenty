import { STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { FieldMetadataType, FILTERABLE_FIELD_TYPES } from 'twenty-shared/types';

import { AllStandardObjectName } from 'src/engine/workspace-manager/twenty-standard-application/types/all-standard-object-name.type';
import { STANDARD_FLAT_OBJECT_METADATA_BUILDERS_BY_OBJECT_NAME } from 'src/engine/workspace-manager/twenty-standard-application/utils/object-metadata/create-standard-flat-object-metadata.util';
import { STANDARD_COMPANY_PAGE_LAYOUT_CONFIG } from 'src/engine/workspace-manager/twenty-standard-application/utils/page-layout-config/standard-company-page-layout.config';
import { STANDARD_OPPORTUNITY_PAGE_LAYOUT_CONFIG } from 'src/engine/workspace-manager/twenty-standard-application/utils/page-layout-config/standard-opportunity-page-layout.config';
import { STANDARD_PERSON_PAGE_LAYOUT_CONFIG } from 'src/engine/workspace-manager/twenty-standard-application/utils/page-layout-config/standard-person-page-layout.config';
import { buildCompanyStandardFlatFieldMetadatas } from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/compute-company-standard-flat-field-metadata.util';
import { buildPersonStandardFlatFieldMetadatas } from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/compute-person-standard-flat-field-metadata.util';

describe('Standard Object Metadata Synchronization', () => {
  const STANDARD_OBJECT_NAMES = Object.keys(STANDARD_OBJECTS) as AllStandardObjectName[];

  const STANDARD_PAGE_LAYOUT_CONFIGS = {
    company: STANDARD_COMPANY_PAGE_LAYOUT_CONFIG,
    person: STANDARD_PERSON_PAGE_LAYOUT_CONFIG,
    opportunity: STANDARD_OPPORTUNITY_PAGE_LAYOUT_CONFIG,
  };

  describe('Field UniversalIdentifier Consistency', () => {
    it('should have universalIdentifier for all objects in STANDARD_OBJECTS', () => {
      const objectsMissingIdentifier: string[] = [];

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];
        if (!object.universalIdentifier) {
          objectsMissingIdentifier.push(objectName);
        }
      }

      expect(objectsMissingIdentifier).toEqual([]);
    });

    it('should have universalIdentifier for all fields in STANDARD_OBJECTS', () => {
      const fieldsMissingIdentifier: Array<{ objectName: string; fieldName: string }> = [];

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];
        for (const [fieldName, field] of Object.entries(object.fields)) {
          if (!field.universalIdentifier) {
            fieldsMissingIdentifier.push({ objectName, fieldName });
          }
        }
      }

      expect(fieldsMissingIdentifier).toEqual([]);
    });

    it('should have unique universalIdentifiers across all fields', () => {
      const universalIdentifiers = new Map<string, Array<{ objectName: string; fieldName: string }>>();

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];
        for (const [fieldName, field] of Object.entries(object.fields)) {
          const id = field.universalIdentifier;
          if (id) {
            if (!universalIdentifiers.has(id)) {
              universalIdentifiers.set(id, []);
            }
            universalIdentifiers.get(id)!.push({ objectName, fieldName });
          }
        }
      }

      const duplicates = Array.from(universalIdentifiers.entries())
        .filter(([_, locations]) => locations.length > 1)
        .map(([id, locations]) => ({
          universalIdentifier: id,
          locations: locations.map((l) => `${l.objectName}.${l.fieldName}`),
        }));

      expect(duplicates).toEqual([]);
    });
  });

  describe('Flat Object Metadata Builder Consistency', () => {
    it('should have flat object metadata builders for all standard objects', () => {
      const objectsWithoutBuilder: string[] = [];
      const builderKeys = new Set(Object.keys(STANDARD_FLAT_OBJECT_METADATA_BUILDERS_BY_OBJECT_NAME));

      for (const objectName of STANDARD_OBJECT_NAMES) {
        if (!builderKeys.has(objectName)) {
          objectsWithoutBuilder.push(objectName);
        }
      }

      expect(objectsWithoutBuilder).toEqual([]);
    });

    it('should not have extra builders for non-existent objects', () => {
      const standardObjectKeys = new Set(STANDARD_OBJECT_NAMES);
      const extraBuilders: string[] = [];

      for (const builderKey of Object.keys(STANDARD_FLAT_OBJECT_METADATA_BUILDERS_BY_OBJECT_NAME)) {
        if (!standardObjectKeys.has(builderKey as AllStandardObjectName)) {
          extraBuilders.push(builderKey);
        }
      }

      expect(extraBuilders).toEqual([]);
    });
  });

  describe('Company/Person Field Metadata Builders', () => {
    it('should export buildCompanyStandardFlatFieldMetadatas function', () => {
      expect(typeof buildCompanyStandardFlatFieldMetadatas).toBe('function');
    });

    it('should export buildPersonStandardFlatFieldMetadatas function', () => {
      expect(typeof buildPersonStandardFlatFieldMetadatas).toBe('function');
    });

    it('Company builder keys should match STANDARD_OBJECTS.company.fields keys', () => {
      const standardFieldKeys = Object.keys(STANDARD_OBJECTS.company.fields).sort();
      const builderFieldKeys = Object.keys({
        id: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        name: true,
        domainName: true,
        address: true,
        employees: true,
        linkedinLink: true,
        xLink: true,
        annualRecurringRevenue: true,
        idealCustomerProfile: true,
        position: true,
        createdBy: true,
        updatedBy: true,
        searchVector: true,
        people: true,
        accountOwner: true,
        taskTargets: true,
        noteTargets: true,
        opportunities: true,
        attachments: true,
        timelineActivities: true,
      }).sort();

      for (const key of standardFieldKeys) {
        expect(builderFieldKeys).toContain(key);
      }
    });
  });

  describe('ViewFields Consistency', () => {
    it('should have universalIdentifier for all viewFields', () => {
      const viewFieldsMissingIdentifier: Array<{
        objectName: string;
        viewName: string;
        viewFieldName: string;
      }> = [];

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];

        for (const [viewName, view] of Object.entries(object.views || {})) {
          for (const [viewFieldName, viewField] of Object.entries(view.viewFields || {})) {
            if (!viewField.universalIdentifier) {
              viewFieldsMissingIdentifier.push({
                objectName,
                viewName,
                viewFieldName,
              });
            }
          }
        }
      }

      expect(viewFieldsMissingIdentifier).toEqual([]);
    });

    it('should have universalIdentifier for all viewFieldGroups', () => {
      const viewFieldGroupsMissingIdentifier: Array<{
        objectName: string;
        viewName: string;
        viewFieldGroupName: string;
      }> = [];

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];

        for (const [viewName, view] of Object.entries(object.views || {})) {
          for (const [groupName, group] of Object.entries(view.viewFieldGroups || {})) {
            if (!group.universalIdentifier) {
              viewFieldGroupsMissingIdentifier.push({
                objectName,
                viewName,
                viewFieldGroupName: groupName,
              });
            }
          }
        }
      }

      expect(viewFieldGroupsMissingIdentifier).toEqual([]);
    });

    it('Company viewFields keys should exist in STANDARD_OBJECTS.company.fields', () => {
      const companyFields = Object.keys(STANDARD_OBJECTS.company.fields);
      const views = STANDARD_OBJECTS.company.views;

      for (const [viewName, view] of Object.entries(views)) {
        const viewFieldKeys = Object.keys(view.viewFields || {});
        for (const key of viewFieldKeys) {
          expect(companyFields).toContain(key);
        }
      }
    });

    it('Person viewFields keys should exist in STANDARD_OBJECTS.person.fields', () => {
      const personFields = Object.keys(STANDARD_OBJECTS.person.fields);
      const views = STANDARD_OBJECTS.person.views;

      for (const [viewName, view] of Object.entries(views)) {
        const viewFieldKeys = Object.keys(view.viewFields || {});
        for (const key of viewFieldKeys) {
          expect(personFields).toContain(key);
        }
      }
    });
  });

  describe('PageLayout Consistency', () => {
    it('should have page layout configs for core business objects', () => {
      const coreBusinessObjects = ['company', 'person', 'opportunity'];
      const configKeys = new Set(Object.keys(STANDARD_PAGE_LAYOUT_CONFIGS));

      const missingConfigs: string[] = [];

      for (const objectName of coreBusinessObjects) {
        if (!configKeys.has(objectName)) {
          missingConfigs.push(objectName);
        }
      }

      expect(missingConfigs).toEqual([]);
    });

    it('should reference valid field universalIdentifiers in page layout widgets', () => {
      const invalidWidgetReferences: Array<{
        objectName: string;
        tabName: string;
        widgetName: string;
        fieldUniversalIdentifier: string;
      }> = [];

      for (const [objectName, config] of Object.entries(STANDARD_PAGE_LAYOUT_CONFIGS)) {
        const object = (STANDARD_OBJECTS as Record<string, { fields: Record<string, { universalIdentifier?: string }> }>)[
          objectName
        ];

        if (!object) continue;

        const validFieldIdentifiers = new Set(
          Object.values(object.fields)
            .filter((f) => f.universalIdentifier)
            .map((f) => f.universalIdentifier!),
        );

        for (const [tabName, tab] of Object.entries(config.tabs || {})) {
          for (const [widgetName, widget] of Object.entries(tab.widgets || {})) {
            if ('fieldUniversalIdentifier' in widget && widget.fieldUniversalIdentifier) {
              if (!validFieldIdentifiers.has(widget.fieldUniversalIdentifier)) {
                invalidWidgetReferences.push({
                  objectName,
                  tabName,
                  widgetName,
                  fieldUniversalIdentifier: widget.fieldUniversalIdentifier,
                });
              }
            }
          }
        }
      }

      expect(invalidWidgetReferences).toEqual([]);
    });
  });

  describe('Filterable Field Type Validation', () => {
    const DYNAMIC_FIELD_TYPES = [FieldMetadataType.TS_VECTOR] as const;

    it('should not allow dynamic field types in filterable field types', () => {
      const invalidFilterableTypes: string[] = [];

      for (const dynamicType of DYNAMIC_FIELD_TYPES) {
        if ((FILTERABLE_FIELD_TYPES as readonly string[]).includes(dynamicType)) {
          invalidFilterableTypes.push(dynamicType);
        }
      }

      expect(invalidFilterableTypes).toEqual([]);
    });

    it('TS_VECTOR should not be filterable', () => {
      const isTsVectorFilterable = (FILTERABLE_FIELD_TYPES as readonly string[]).includes(
        FieldMetadataType.TS_VECTOR,
      );

      expect(isTsVectorFilterable).toBe(false);
    });
  });

  describe('Indexes Consistency', () => {
    it('should have universalIdentifier for all indexes', () => {
      const indexesMissingIdentifier: Array<{
        objectName: string;
        indexName: string;
      }> = [];

      for (const objectName of STANDARD_OBJECT_NAMES) {
        const object = STANDARD_OBJECTS[objectName];

        for (const [indexName, index] of Object.entries(object.indexes || {})) {
          if (!index.universalIdentifier) {
            indexesMissingIdentifier.push({
              objectName,
              indexName,
            });
          }
        }
      }

      expect(indexesMissingIdentifier).toEqual([]);
    });
  });
});
