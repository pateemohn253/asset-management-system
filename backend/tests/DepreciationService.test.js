/**
 * Unit Tests for Depreciation Service
 * 
 * These tests demonstrate that the DepreciationService is truly independent
 * and can be tested in isolation without any dependencies.
 */

const depreciationService = require('../services/DepreciationService');

describe('DepreciationService', () => {
  describe('calculateAnnualDepreciation', () => {
    test('should calculate annual depreciation correctly', () => {
      const result = depreciationService.calculateAnnualDepreciation(100000, 5, 0);
      expect(result).toBe(20000);
    });

    test('should handle salvage value', () => {
      const result = depreciationService.calculateAnnualDepreciation(100000, 5, 10000);
      expect(result).toBe(18000);
    });

    test('should throw error for invalid purchase price', () => {
      expect(() => {
        depreciationService.calculateAnnualDepreciation(0, 5);
      }).toThrow('Purchase price must be greater than 0');
    });

    test('should throw error for invalid useful life', () => {
      expect(() => {
        depreciationService.calculateAnnualDepreciation(100000, 0);
      }).toThrow('Useful life must be greater than 0');
    });

    test('should throw error when salvage value >= purchase price', () => {
      expect(() => {
        depreciationService.calculateAnnualDepreciation(100000, 5, 100000);
      }).toThrow('Salvage value must be less than purchase price');
    });
  });

  describe('calculateAccumulatedDepreciation', () => {
    test('should calculate accumulated depreciation for 1 year', () => {
      const purchaseDate = new Date('2023-01-01');
      const currentDate = new Date('2024-01-01');
      
      const result = depreciationService.calculateAccumulatedDepreciation(
        100000,
        purchaseDate,
        5,
        currentDate
      );

      expect(result.annualDepreciation).toBe(20000);
      expect(result.yearsElapsed).toBeCloseTo(1, 1);
      expect(result.accumulatedDepreciation).toBeCloseTo(20000, 0);
      expect(result.bookValue).toBeCloseTo(80000, 0);
      expect(result.fullyDepreciated).toBe(false);
    });

    test('should cap at useful life', () => {
      const purchaseDate = new Date('2020-01-01');
      const currentDate = new Date('2030-01-01'); // 10 years later
      
      const result = depreciationService.calculateAccumulatedDepreciation(
        100000,
        purchaseDate,
        5, // but only 5 years useful life
        currentDate
      );

      expect(result.yearsElapsed).toBeCloseTo(10, 1);
      expect(result.accumulatedDepreciation).toBe(100000); // Fully depreciated
      expect(result.bookValue).toBe(0);
      expect(result.fullyDepreciated).toBe(true);
    });

    test('should respect salvage value', () => {
      const purchaseDate = new Date('2020-01-01');
      const currentDate = new Date('2030-01-01');
      
      const result = depreciationService.calculateAccumulatedDepreciation(
        100000,
        purchaseDate,
        5,
        currentDate,
        10000 // salvage value
      );

      expect(result.bookValue).toBe(10000); // Should not go below salvage value
    });
  });

  describe('getDepreciationSchedule', () => {
    test('should generate complete depreciation schedule', () => {
      const schedule = depreciationService.getDepreciationSchedule(100000, 5);

      expect(schedule).toHaveLength(5);
      expect(schedule[0].year).toBe(1);
      expect(schedule[0].annualDepreciation).toBe(20000);
      expect(schedule[0].accumulatedDepreciation).toBe(20000);
      expect(schedule[0].bookValue).toBe(80000);

      expect(schedule[4].year).toBe(5);
      expect(schedule[4].accumulatedDepreciation).toBe(100000);
      expect(schedule[4].bookValue).toBe(0);
    });

    test('should handle salvage value in schedule', () => {
      const schedule = depreciationService.getDepreciationSchedule(100000, 5, 10000);

      expect(schedule[4].bookValue).toBe(10000); // Ends at salvage value
    });
  });

  describe('getCurrentBookValue', () => {
    test('should return current book value', () => {
      const purchaseDate = new Date('2023-01-01');
      const currentDate = new Date('2025-01-01'); // 2 years later

      const bookValue = depreciationService.getCurrentBookValue(
        100000,
        purchaseDate,
        5,
        currentDate
      );

      expect(bookValue).toBeCloseTo(60000, 0); // 100000 - (20000 * 2)
    });

    test('should not go below salvage value', () => {
      const purchaseDate = new Date('2020-01-01');
      const currentDate = new Date('2030-01-01');

      const bookValue = depreciationService.getCurrentBookValue(
        100000,
        purchaseDate,
        5,
        currentDate,
        10000 // salvage value
      );

      expect(bookValue).toBe(10000);
    });
  });
});
