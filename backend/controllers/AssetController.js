/**
 * Asset Controller
 * 
 * This controller handles HTTP requests and responses.
 * NO BUSINESS LOGIC should be here - all logic is delegated to AssetService.
 */

const assetService = require('../services/AssetService');
const aiService = require('../services/AIService');

class AssetController {
  /**
   * GET /api/assets
   * Get all assets
   */
  async getAllAssets(req, res) {
    try {
      const assets = assetService.getAllAssets();
      res.json(assets);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/assets/:id
   * Get asset by ID
   */
  async getAssetById(req, res) {
    try {
      const asset = assetService.getAssetById(req.params.id);
      res.json(asset);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  /**
   * POST /api/assets
   * Create new asset
   */
  async createAsset(req, res) {
    try {
      const newAsset = assetService.createAsset(req.body);
      res.status(201).json(newAsset);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  /**
   * PUT /api/assets/:id
   * Update asset
   */
  async updateAsset(req, res) {
    try {
      const updatedAsset = assetService.updateAsset(req.params.id, req.body);
      res.json(updatedAsset);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  /**
   * DELETE /api/assets/:id
   * Delete asset
   */
  async deleteAsset(req, res) {
    try {
      const result = assetService.deleteAsset(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  /**
   * GET /api/assets/search?q=query
   * Search assets
   */
  async searchAssets(req, res) {
    try {
      const query = req.query.q || '';
      const assets = assetService.searchAssets(query);
      res.json(assets);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/assets/summary
   * Get summary statistics
   */
  async getSummary(req, res) {
    try {
      const summary = assetService.getSummary();
      res.json(summary);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /api/assets/:id/depreciation-schedule
   * Get depreciation schedule for asset
   */
  async getDepreciationSchedule(req, res) {
    try {
      const schedule = assetService.getDepreciationSchedule(req.params.id);
      res.json(schedule);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  /**
   * POST /api/assets/auto-categorize
   * Auto-categorize asset using AI
   */
  async autoCategorize(req, res) {
    try {
      const { assetName } = req.body;
      if (!assetName) {
        return res.status(400).json({ error: 'Asset name is required' });
      }

      const category = await aiService.autoCategorizeAsset(assetName);
      res.json({ category });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

// Export singleton instance
module.exports = new AssetController();
