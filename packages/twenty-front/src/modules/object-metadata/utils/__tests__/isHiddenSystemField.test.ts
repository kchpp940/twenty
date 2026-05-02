import { isHiddenSystemField } from '@/object-metadata/utils/isHiddenSystemField';

describe('isHiddenSystemField', () => {
  describe('Hidden system fields should return true', () => {
    it('should return true for id field when isSystem is true', () => {
      const field = {
        name: 'id',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(true);
    });

    it('should return true for searchVector field when isSystem is true', () => {
      const field = {
        name: 'searchVector',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(true);
    });

    it('should return true for position field when isSystem is true', () => {
      const field = {
        name: 'position',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(true);
    });
  });

  describe('Visible system fields should return false', () => {
    it('should return false for createdAt field when isSystem is true', () => {
      const field = {
        name: 'createdAt',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for updatedAt field when isSystem is true', () => {
      const field = {
        name: 'updatedAt',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for deletedAt field when isSystem is true', () => {
      const field = {
        name: 'deletedAt',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for createdBy field when isSystem is true', () => {
      const field = {
        name: 'createdBy',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for updatedBy field when isSystem is true', () => {
      const field = {
        name: 'updatedBy',
        isSystem: true,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });
  });

  describe('Non-system fields should return false', () => {
    it('should return false for custom field when isSystem is false', () => {
      const field = {
        name: 'customField',
        isSystem: false,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for name field when isSystem is false', () => {
      const field = {
        name: 'name',
        isSystem: false,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for id field when isSystem is false', () => {
      const field = {
        name: 'id',
        isSystem: false,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should return false when isSystem is null', () => {
      const field = {
        name: 'id',
        isSystem: null,
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false when isSystem is undefined', () => {
      const field = {
        name: 'id',
      };

      expect(isHiddenSystemField(field)).toBe(false);
    });

    it('should return false for hidden field names when isSystem is not true', () => {
      const field1 = {
        name: 'searchVector',
        isSystem: false,
      };

      const field2 = {
        name: 'position',
        isSystem: null,
      };

      expect(isHiddenSystemField(field1)).toBe(false);
      expect(isHiddenSystemField(field2)).toBe(false);
    });
  });
});
