import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { MyButton, MyCard, MyTable } from '../ui-core';
import { assetService } from '../services/api';

const AssetList = () => {
  const [assets, setAssets] = useState([]);
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [summary, setSummary] = useState({ totalAssets: 0, totalValue: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // Form state
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    category: '',
    purchaseDate: '',
    purchasePrice: '',
    responsiblePerson: '',
    usefulLife: '',
  });

  // Load assets on mount
  useEffect(() => {
    loadAssets();
    loadSummary();
  }, []);

  // Filter assets when search query changes
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredAssets(assets);
    } else {
      searchAssets(searchQuery);
    }
  }, [searchQuery, assets]);

  const loadAssets = async () => {
    try {
      setLoading(true);
      const data = await assetService.getAllAssets();
      setAssets(data);
      setFilteredAssets(data);
    } catch (error) {
      showSnackbar('Failed to load assets', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadSummary = async () => {
    try {
      const data = await assetService.getSummary();
      setSummary(data);
    } catch (error) {
      console.error('Failed to load summary', error);
    }
  };

  const searchAssets = async (query) => {
    try {
      const data = await assetService.searchAssets(query);
      setFilteredAssets(data);
    } catch (error) {
      showSnackbar('Search failed', 'error');
    }
  };

  const handleOpenDialog = (asset = null) => {
    if (asset) {
      setEditingAsset(asset);
      setFormData({
        code: asset.code,
        name: asset.name,
        category: asset.category,
        purchaseDate: asset.purchaseDate.split('T')[0],
        purchasePrice: asset.purchasePrice,
        responsiblePerson: asset.responsiblePerson,
        usefulLife: asset.usefulLife,
      });
    } else {
      setEditingAsset(null);
      setFormData({
        code: '',
        name: '',
        category: '',
        purchaseDate: '',
        purchasePrice: '',
        responsiblePerson: '',
        usefulLife: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingAsset(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Auto-categorize when asset name changes
  const handleNameChange = async (e) => {
    const name = e.target.value;
    setFormData((prev) => ({ ...prev, name }));

    // Trigger AI categorization if name is long enough
    if (name.length > 5 && !editingAsset) {
      try {
        const result = await assetService.autoCategorize(name);
        if (result.category) {
          setFormData((prev) => ({ ...prev, category: result.category }));
        }
      } catch (error) {
        console.error('Auto-categorization failed', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAsset) {
        await assetService.updateAsset(editingAsset.id, formData);
        showSnackbar('Asset updated successfully', 'success');
      } else {
        await assetService.createAsset(formData);
        showSnackbar('Asset created successfully', 'success');
      }
      handleCloseDialog();
      loadAssets();
      loadSummary();
    } catch (error) {
      showSnackbar('Operation failed', 'error');
    }
  };

  const handleDelete = async (asset) => {
    if (window.confirm(`Are you sure you want to delete ${asset.name}?`)) {
      try {
        await assetService.deleteAsset(asset.id);
        showSnackbar('Asset deleted successfully', 'success');
        loadAssets();
        loadSummary();
      } catch (error) {
        showSnackbar('Delete failed', 'error');
      }
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const columns = [
    { id: 'code', label: 'รหัส' },
    { id: 'name', label: 'ชื่อครุภัณฑ์' },
    { id: 'category', label: 'หมวดหมู่' },
    {
      id: 'purchasePrice',
      label: 'ราคา (บาท)',
      align: 'right',
      render: (value) => value.toLocaleString(),
    },
    { id: 'responsiblePerson', label: 'ผู้รับผิดชอบ' },
    {
      id: 'purchaseDate',
      label: 'วันที่ซื้อ',
      render: (value) => new Date(value).toLocaleDateString('th-TH'),
    },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>
          ระบบจัดการครุภัณฑ์
        </Typography>
        <Typography variant="body1" color="text.secondary">
          ติดตาม ตรวจสอบ และบริหารจัดการครุภัณฑ์ภายในหน่วยงาน
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <MyCard
            title="จำนวนครุภัณฑ์ทั้งหมด"
            sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}
            headerSx={{ color: 'white' }}
          >
            <Typography variant="h3" fontWeight={700}>
              {summary.totalAssets}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              รายการ
            </Typography>
          </MyCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <MyCard
            title="มูลค่ารวมทั้งหมด"
            sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}
            headerSx={{ color: 'white' }}
          >
            <Typography variant="h3" fontWeight={700}>
              ฿{summary.totalValue.toLocaleString()}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              บาท
            </Typography>
          </MyCard>
        </Grid>
      </Grid>

      {/* Search and Add Button */}
      <Grid container spacing={2} sx={{ mb: 3 }} alignItems="center">
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ค้นหาด้วย รหัส, ชื่อ, หรือผู้รับผิดชอบ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ backgroundColor: 'white', borderRadius: '8px' }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MyButton
            fullWidth
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            size="large"
          >
            เพิ่มครุภัณฑ์
          </MyButton>
        </Grid>
      </Grid>

      {/* Asset Table */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <MyTable
          columns={columns}
          data={filteredAssets}
          onEdit={handleOpenDialog}
          onDelete={handleDelete}
        />
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingAsset ? 'แก้ไขครุภัณฑ์' : 'เพิ่มครุภัณฑ์'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="รหัสครุภัณฑ์"
                  name="code"
                  value={formData.code}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="ชื่อครุภัณฑ์"
                  name="name"
                  value={formData.name}
                  onChange={handleNameChange}
                  required
                  helperText="AI จะช่วยเลือกหมวดหมู่ให้อัตโนมัติ"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="หมวดหมู่"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  helperText={formData.category && !editingAsset ? '✨ เลือกโดย AI' : ''}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="วันที่ซื้อ"
                  name="purchaseDate"
                  type="date"
                  value={formData.purchaseDate}
                  onChange={handleInputChange}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ราคา (บาท)"
                  name="purchasePrice"
                  type="number"
                  value={formData.purchasePrice}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="ผู้รับผิดชอบ"
                  name="responsiblePerson"
                  value={formData.responsiblePerson}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="อายุการใช้งาน (ปี)"
                  name="usefulLife"
                  type="number"
                  value={formData.usefulLife}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <MyButton variant="outlined" onClick={handleCloseDialog}>
              ยกเลิก
            </MyButton>
            <MyButton type="submit">{editingAsset ? 'บันทึก' : 'เพิ่ม'}</MyButton>
          </DialogActions>
        </form>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default AssetList;
