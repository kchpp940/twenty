import { STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { FieldMetadataType, FILTERABLE_FIELD_TYPES } from 'twenty-shared/types';

import { STANDARD_COMPANY_PAGE_LAYOUT_CONFIG } from 'src/engine/workspace-manager/twenty-standard-application/utils/page-layout-config/standard-company-page-layout.config';
import { STANDARD_PERSON_PAGE_LAYOUT_CONFIG } from 'src/engine/workspace-manager/twenty-standard-application/utils/page-layout-config/standard-person-page-layout.config';
import { buildCompanyStandardFlatFieldMetadatas } from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/compute-company-standard-flat-field-metadata.util';
import { buildPersonStandardFlatFieldMetadatas } from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/compute-person-standard-flat-field-metadata.util';

describe('Standard Object Flat Metadata Boundary Tests', () => {
  describe('Company/Person Flat Field Metadata Consistency', () => {
    it('Company flat field metadata builder should generate all fields from STANDARD_OBJECTS', () => {
      const standardFieldKeys = Object.keys(STANDARD_OBJECTS.company.fields);
      const companyFlatFields = buildCompanyStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.company,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      const builtFieldNames = companyFlatFields.map((f) => f.name);

      standardFieldKeys.forEach((key) => {
        expect(builtFieldNames).toContain(key);
      });
    });

    it('Person flat field metadata builder should generate all fields from STANDARD_OBJECTS', () => {
      const standardFieldKeys = Object.keys(STANDARD_OBJECTS.person.fields);
      const personFlatFields = buildPersonStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.person,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      const builtFieldNames = personFlatFields.map((f) => f.name);

      standardFieldKeys.forEach((key) => {
        expect(builtFieldNames).toContain(key);
      });
    });

    it('Company flat fields should have valid FieldMetadataType values', () => {
      const companyFlatFields = buildCompanyStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.company,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      companyFlatFields.forEach((field) => {
        expect(field.type).toBeDefined();
        expect(Object.values(FieldMetadataType)).toContain(field.type);
      });
    });

    it('Person flat fields should have valid FieldMetadataType values', () => {
      const personFlatFields = buildPersonStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.person,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      personFlatFields.forEach((field) => {
        expect(field.type).toBeDefined();
        expect(Object.values(FieldMetadataType)).toContain(field.type);
      });
    });

    it('Company flat field types should match STANDARD_OBJECTS field types', () => {
      const companyFlatFields = buildCompanyStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.company,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      const flatFieldMap = new Map(
        companyFlatFields.map((f) => [f.name, f.type]),
      );

      Object.entries(STANDARD_OBJECTS.company.fields).forEach(
        ([fieldName, fieldDef]) => {
          const flatType = flatFieldMap.get(fieldName);
          expect(flatType).toBe(fieldDef.type);
        },
      );
    });

    it('Person flat field types should match STANDARD_OBJECTS field types', () => {
      const personFlatFields = buildPersonStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.person,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      const flatFieldMap = new Map(
        personFlatFields.map((f) => [f.name, f.type]),
      );

      Object.entries(STANDARD_OBJECTS.person.fields).forEach(
        ([fieldName, fieldDef]) => {
          const flatType = flatFieldMap.get(fieldName);
          expect(flatType).toBe(fieldDef.type);
        },
      );
    });
  });

  describe('PageLayout Field Reference Validation', () => {
    it('Company PageLayout tabs should reference valid field universalIdentifiers', () => {
      const companyFieldIdentifiers = new Set(
        Object.values(STANDARD_OBJECTS.company.fields)
          .filter((f) => f.universalIdentifier)
          .map((f) => f.universalIdentifier!),
      );

      const invalidReferences: Array<{
        tabName: string;
        widgetName: string;
        fieldUniversalIdentifier: string;
      }> = [];

      for (const [tabName, tab] of Object.entries(
        STANDARD_COMPANY_PAGE_LAYOUT_CONFIG.tabs || {},
      )) {
        for (const [widgetName, widget] of Object.entries(tab.widgets || {})) {
          if (
            'fieldUniversalIdentifier' in widget &&
            widget.fieldUniversalIdentifier
          ) {
            if (!companyFieldIdentifiers.has(widget.fieldUniversalIdentifier)) {
              invalidReferences.push({
                tabName,
                widgetName,
                fieldUniversalIdentifier: widget.fieldUniversalIdentifier,
              });
            }
          }
        }
      }

      expect(invalidReferences).toEqual([]);
    });

    it('Person PageLayout tabs should reference valid field universalIdentifiers', () => {
      const personFieldIdentifiers = new Set(
        Object.values(STANDARD_OBJECTS.person.fields)
          .filter((f) => f.universalIdentifier)
          .map((f) => f.universalIdentifier!),
      );

      const invalidReferences: Array<{
        tabName: string;
        widgetName: string;
        fieldUniversalIdentifier: string;
      }> = [];

      for (const [tabName, tab] of Object.entries(
        STANDARD_PERSON_PAGE_LAYOUT_CONFIG.tabs || {},
      )) {
        for (const [widgetName, widget] of Object.entries(tab.widgets || {})) {
          if (
            'fieldUniversalIdentifier' in widget &&
            widget.fieldUniversalIdentifier
          ) {
            if (!personFieldIdentifiers.has(widget.fieldUniversalIdentifier)) {
              invalidReferences.push({
                tabName,
                widgetName,
                fieldUniversalIdentifier: widget.fieldUniversalIdentifier,
              });
            }
          }
        }
      }

      expect(invalidReferences).toEqual([]);
    });

    it('Company PageLayout should not have duplicate universalIdentifiers across widgets', () => {
      const usedIdentifiers = new Map<string, Array<{ tabName: string; widgetName: string }>>();

      for (const [tabName, tab] of Object.entries(
        STANDARD_COMPANY_PAGE_LAYOUT_CONFIG.tabs || {},
      )) {
        for (const [widgetName, widget] of Object.entries(tab.widgets || {})) {
          if (
            'fieldUniversalIdentifier' in widget &&
            widget.fieldUniversalIdentifier
          ) {
            const id = widget.fieldUniversalIdentifier;
            if (!usedIdentifiers.has(id)) {
              usedIdentifiers.set(id, []);
            }
            usedIdentifiers.get(id)!.push({ tabName, widgetName });
          }
        }
      }

      const duplicates = Array.from(usedIdentifiers.entries())
        .filter(([_, locations]) => locations.length > 1)
        .map(([id, locations]) => ({
          universalIdentifier: id,
          locations: locations.map((l) => `${l.tabName}.${l.widgetName}`),
        }));

      expect(duplicates).toEqual([]);
    });

    it('Person PageLayout should not have duplicate universalIdentifiers across widgets', () => {
      const usedIdentifiers = new Map<string, Array<{ tabName: string; widgetName: string }>>();

      for (const [tabName, tab] of Object.entries(
        STANDARD_PERSON_PAGE_LAYOUT_CONFIG.tabs || {},
      )) {
        for (const [widgetName, widget] of Object.entries(tab.widgets || {})) {
          if (
            'fieldUniversalIdentifier' in widget &&
            widget.fieldUniversalIdentifier
          ) {
            const id = widget.fieldUniversalIdentifier;
            if (!usedIdentifiers.has(id)) {
              usedIdentifiers.set(id, []);
            }
            usedIdentifiers.get(id)!.push({ tabName, widgetName });
          }
        }
      }

      const duplicates = Array.from(usedIdentifiers.entries())
        .filter(([_, locations]) => locations.length > 1)
        .map(([id, locations]) => ({
          universalIdentifier: id,
          locations: locations.map((l) => `${l.tabName}.${l.widgetName}`),
        }));

      expect(duplicates).toEqual([]);
    });
  });

  describe('GraphQL/Codegen Field Type Boundary Tests', () => {
    it('FILTERABLE_FIELD_TYPES should only contain valid FieldMetadataType values', () => {
      const allFieldTypes = new Set(Object.values(FieldMetadataType));

      const invalidTypes: string[] = [];

      for (const type of FILTERABLE_FIELD_TYPES) {
        if (!allFieldTypes.has(type as FieldMetadataType)) {
          invalidTypes.push(type);
        }
      }

      expect(invalidTypes).toEqual([]);
    });
  });

  describe('Filter Field Type Boundary Tests', () => {
    const DYNAMIC_FIELD_TYPES = [
      FieldMetadataType.TS_VECTOR,
      FieldMetadataType.POSITION,
    ] as const;

    it('TS_VECTOR should not be filterable (dynamic field for search)', () => {
      const isFilterable = (FILTERABLE_FIELD_TYPES as readonly string[]).includes(
        FieldMetadataType.TS_VECTOR,
      );

      expect(isFilterable).toBe(false);
    });

    it('POSITION should not be filterable (special position field)', () => {
      const isFilterable = (FILTERABLE_FIELD_TYPES as readonly string[]).includes(
        FieldMetadataType.POSITION,
      );

      expect(isFilterable).toBe(false);
    });

    it('No dynamic field types should be in filterable field types', () => {
      const invalidFilterableTypes: string[] = [];

      for (const dynamicType of DYNAMIC_FIELD_TYPES) {
        if ((FILTERABLE_FIELD_TYPES as readonly string[]).includes(dynamicType)) {
          invalidFilterableTypes.push(dynamicType);
        }
      }

      expect(invalidFilterableTypes).toEqual([]);
    });
  });

  describe('Company/Person isSystem and isActive Field Properties', () => {
    it('Company standard fields should be isSystem=true and isActive=true', () => {
      const companyFlatFields = buildCompanyStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.company,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      companyFlatFields.forEach((field) => {
        expect(field.isSystem).toBe(true);
        expect(field.isActive).toBe(true);
      });
    });

    it('Person standard fields should be isSystem=true and isActive=true', () => {
      const personFlatFields = buildPersonStandardFlatFieldMetadatas({
        standardObject: STANDARD_OBJECTS.person,
        objectMetadataId: '00000000-0000-0000-0000-000000000000',
        workspaceId: '00000000-0000-0000-0000-000000000000',
      });

      personFlatFields.forEach((field) => {
        expect(field.isSystem).toBe(true);
        expect(field.isActive).toBe(true);
      });
    });
  });
});
