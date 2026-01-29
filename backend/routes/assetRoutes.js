/**
 * Asset Routes
 * 
 * Defines all API endpoints for asset management
 */

const express = require('express');
const router = express.Router();
const assetController = require('../controllers/AssetController');

// Asset CRUD routes
router.get('/assets', assetController.getAllAssets.bind(assetController));
router.get('/assets/search', assetController.searchAssets.bind(assetController));
router.get('/assets/summary', assetController.getSummary.bind(assetController));
router.get('/assets/:id', assetController.getAssetById.bind(assetController));
router.get('/assets/:id/depreciation-schedule', assetController.getDepreciationSchedule.bind(assetController));
router.post('/assets', assetController.createAsset.bind(assetController));
router.put('/assets/:id', assetController.updateAsset.bind(assetController));
router.delete('/assets/:id', assetController.deleteAsset.bind(assetController));

// AI auto-categorization route
router.post('/assets/auto-categorize', assetController.autoCategorize.bind(assetController));

module.exports = router;
