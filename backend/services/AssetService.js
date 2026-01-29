/**
 * Asset Service
 * 
 * This is a CORE SERVICE that handles all business logic related to assets.
 * Controllers should only call this service, not perform logic themselves.
 */

const depreciationService = require('./DepreciationService');

class AssetService {
  constructor() {
    // In-memory database for demo (replace with real DB in production)
    this.assets = [
      {
        id: 1,
        code: 'NB-001',
        name: 'Notebook Dell Latitude 5420',
        category: 'Computer',
        purchaseDate: '2023-01-15',
        purchasePrice: 35000,
        responsiblePerson: 'สมชาย ใจดี',
        usefulLife: 5,
      },
      {
        id: 2,
        code: 'CH-001',
        name: 'เก้าอี้สำนักงาน Herman Miller',
        category: 'Office Furniture',
        purchaseDate: '2023-03-20',
        purchasePrice: 15000,
        responsiblePerson: 'สมหญิง รักงาน',
        usefulLife: 7,
      },
      {
        id: 3,
        code: 'PR-001',
        name: 'เครื่องพิมพ์ HP LaserJet Pro',
        category: 'Computer',
        purchaseDate: '2024-06-10',
        purchasePrice: 12000,
        responsiblePerson: 'วิชัย มั่นคง',
        usefulLife: 3,
      },
    ];
    this.nextId = 4;
  }

  /**
   * Get all assets with calculated depreciation
   */
  getAllAssets() {
    return this.assets.map((asset) => this.enrichAssetWithDepreciation(asset));
  }

  /**
   * Get asset by ID
   */
  getAssetById(id) {
    const asset = this.assets.find((a) => a.id === parseInt(id));
    if (!asset) {
      throw new Error('Asset not found');
    }
    return this.enrichAssetWithDepreciation(asset);
  }

  /**
   * Create new asset
   */
  createAsset(assetData) {
    const newAsset = {
      id: this.nextId++,
      code: assetData.code,
      name: assetData.name,
      category: assetData.category,
      purchaseDate: assetData.purchaseDate,
      purchasePrice: parseFloat(assetData.purchasePrice),
      responsiblePerson: assetData.responsiblePerson,
      usefulLife: parseInt(assetData.usefulLife),
    };

    this.assets.push(newAsset);
    return this.enrichAssetWithDepreciation(newAsset);
  }

  /**
   * Update existing asset
   */
  updateAsset(id, assetData) {
    const index = this.assets.findIndex((a) => a.id === parseInt(id));
    if (index === -1) {
      throw new Error('Asset not found');
    }

    this.assets[index] = {
      ...this.assets[index],
      code: assetData.code,
      name: assetData.name,
      category: assetData.category,
      purchaseDate: assetData.purchaseDate,
      purchasePrice: parseFloat(assetData.purchasePrice),
      responsiblePerson: assetData.responsiblePerson,
      usefulLife: parseInt(assetData.usefulLife),
    };

    return this.enrichAssetWithDepreciation(this.assets[index]);
  }

  /**
   * Delete asset
   */
  deleteAsset(id) {
    const index = this.assets.findIndex((a) => a.id === parseInt(id));
    if (index === -1) {
      throw new Error('Asset not found');
    }

    this.assets.splice(index, 1);
    return { success: true, message: 'Asset deleted successfully' };
  }

  /**
   * Search assets by code, name, or responsible person
   */
  searchAssets(query) {
    const lowerQuery = query.toLowerCase();
    const filtered = this.assets.filter(
      (asset) =>
        asset.code.toLowerCase().includes(lowerQuery) ||
        asset.name.toLowerCase().includes(lowerQuery) ||
        asset.responsiblePerson.toLowerCase().includes(lowerQuery)
    );

    return filtered.map((asset) => this.enrichAssetWithDepreciation(asset));
  }

  /**
   * Get summary statistics
   */
  getSummary() {
    const totalAssets = this.assets.length;
    const totalValue = this.assets.reduce((sum, asset) => {
      const bookValue = depreciationService.getCurrentBookValue(
        asset.purchasePrice,
        asset.purchaseDate,
        asset.usefulLife
      );
      return sum + bookValue;
    }, 0);

    return {
      totalAssets,
      totalValue: Math.round(totalValue * 100) / 100,
    };
  }

  /**
   * Enrich asset with depreciation information
   * This demonstrates how we use the DepreciationService
   */
  enrichAssetWithDepreciation(asset) {
    const depreciation = depreciationService.calculateAccumulatedDepreciation(
      asset.purchasePrice,
      asset.purchaseDate,
      asset.usefulLife
    );

    return {
      ...asset,
      depreciation,
    };
  }

  /**
   * Get depreciation schedule for an asset
   */
  getDepreciationSchedule(id) {
    const asset = this.getAssetById(id);
    return depreciationService.getDepreciationSchedule(
      asset.purchasePrice,
      asset.usefulLife
    );
  }
}

// Export singleton instance
module.exports = new AssetService();
