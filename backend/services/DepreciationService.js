/**
 * Depreciation Service
 * 
 * This is a CORE SERVICE module that calculates asset depreciation independently.
 * It can be called from anywhere in the application or tested in isolation.
 * 
 * Method: Straight-Line Depreciation
 * Formula: (Purchase Price - Salvage Value) / Useful Life
 */

class DepreciationService {
  /**
   * Calculate annual depreciation using straight-line method
   * @param {number} purchasePrice - Original cost of the asset
   * @param {number} usefulLife - Expected useful life in years
   * @param {number} salvageValue - Residual value at end of useful life (default: 0)
   * @returns {number} Annual depreciation amount
   */
  calculateAnnualDepreciation(purchasePrice, usefulLife, salvageValue = 0) {
    if (purchasePrice <= 0) {
      throw new Error('Purchase price must be greater than 0');
    }
    if (usefulLife <= 0) {
      throw new Error('Useful life must be greater than 0');
    }
    if (salvageValue < 0) {
      throw new Error('Salvage value cannot be negative');
    }
    if (salvageValue >= purchasePrice) {
      throw new Error('Salvage value must be less than purchase price');
    }

    return (purchasePrice - salvageValue) / usefulLife;
  }

  /**
   * Calculate accumulated depreciation up to a specific date
   * @param {number} purchasePrice - Original cost of the asset
   * @param {Date} purchaseDate - Date of purchase
   * @param {number} usefulLife - Expected useful life in years
   * @param {Date} currentDate - Date to calculate up to (default: today)
   * @param {number} salvageValue - Residual value (default: 0)
   * @returns {Object} Depreciation details
   */
  calculateAccumulatedDepreciation(
    purchasePrice,
    purchaseDate,
    usefulLife,
    currentDate = new Date(),
    salvageValue = 0
  ) {
    const annualDepreciation = this.calculateAnnualDepreciation(
      purchasePrice,
      usefulLife,
      salvageValue
    );

    // Calculate years elapsed
    const purchaseDateObj = new Date(purchaseDate);
    const yearsElapsed = (currentDate - purchaseDateObj) / (1000 * 60 * 60 * 24 * 365.25);

    // Cap at useful life
    const effectiveYears = Math.min(yearsElapsed, usefulLife);
    const accumulatedDepreciation = annualDepreciation * effectiveYears;
    const bookValue = purchasePrice - accumulatedDepreciation;

    return {
      purchasePrice,
      annualDepreciation: Math.round(annualDepreciation * 100) / 100,
      yearsElapsed: Math.round(yearsElapsed * 100) / 100,
      accumulatedDepreciation: Math.round(accumulatedDepreciation * 100) / 100,
      bookValue: Math.max(Math.round(bookValue * 100) / 100, salvageValue),
      fullyDepreciated: yearsElapsed >= usefulLife,
    };
  }

  /**
   * Calculate depreciation schedule for the entire useful life
   * @param {number} purchasePrice - Original cost
   * @param {number} usefulLife - Useful life in years
   * @param {number} salvageValue - Residual value (default: 0)
   * @returns {Array} Year-by-year depreciation schedule
   */
  getDepreciationSchedule(purchasePrice, usefulLife, salvageValue = 0) {
    const annualDepreciation = this.calculateAnnualDepreciation(
      purchasePrice,
      usefulLife,
      salvageValue
    );

    const schedule = [];
    let accumulatedDepreciation = 0;

    for (let year = 1; year <= usefulLife; year++) {
      accumulatedDepreciation += annualDepreciation;
      const bookValue = purchasePrice - accumulatedDepreciation;

      schedule.push({
        year,
        annualDepreciation: Math.round(annualDepreciation * 100) / 100,
        accumulatedDepreciation: Math.round(accumulatedDepreciation * 100) / 100,
        bookValue: Math.max(Math.round(bookValue * 100) / 100, salvageValue),
      });
    }

    return schedule;
  }

  /**
   * Calculate current book value of an asset
   * @param {number} purchasePrice - Original cost
   * @param {Date} purchaseDate - Purchase date
   * @param {number} usefulLife - Useful life in years
   * @param {Date} currentDate - Current date (default: today)
   * @param {number} salvageValue - Residual value (default: 0)
   * @returns {number} Current book value
   */
  getCurrentBookValue(
    purchasePrice,
    purchaseDate,
    usefulLife,
    currentDate = new Date(),
    salvageValue = 0
  ) {
    const result = this.calculateAccumulatedDepreciation(
      purchasePrice,
      purchaseDate,
      usefulLife,
      currentDate,
      salvageValue
    );
    return result.bookValue;
  }
}

// Export singleton instance
module.exports = new DepreciationService();
