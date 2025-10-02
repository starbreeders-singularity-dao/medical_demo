import React, { useState, useEffect } from 'react';
import { TextField, Select, MenuItem, FormControl, InputLabel, Button, Box, Paper, Typography, Grid, Badge } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import formConfig from './formConfig';

const DYNAMIC_FORM_DRAFTS = 'starmed-drafts';

const DynamicForm = () => {
  const [formValues, setFormValues] = useState({});
  const [productOptions, setProductOptions] = useState([]);
  const [drafts, setDrafts] = useState([]);

  // Load drafts from localStorage on initial render
  useEffect(() => {
    const savedDrafts = JSON.parse(localStorage.getItem(DYNAMIC_FORM_DRAFTS) || '[]');
    setDrafts(savedDrafts);
  }, []);

  const resetForm = () => {
      const initialValues = {};
      formConfig.fields.forEach(field => {
          initialValues[field.id] = '';
      });
      setFormValues(initialValues);
      setProductOptions([]);
  }

  // Set initial form values
  useEffect(() => {
    resetForm();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    const newFormValues = { ...formValues, [name]: value };

    // --- Dynamic Logic ---
    if (name === 'productCategory') {
      const dependentOptions = formConfig.dependencies.product[value] || [];
      setProductOptions(dependentOptions);
      newFormValues.product = '';
    }

    setFormValues(newFormValues);
  };

  const handleSaveDraft = () => {
    const newDrafts = [...drafts, formValues];
    setDrafts(newDrafts);
    localStorage.setItem(DYNAMIC_FORM_DRAFTS, JSON.stringify(newDrafts));
    alert('Entwurf gespeichert!');
    resetForm();
  };

  const handleSync = () => {
    if (drafts.length === 0) {
      alert('Keine Entwürfe zum Senden vorhanden.');
      return;
    }
    // Simulate sending data
    console.log('Sende folgende Aufträge:', drafts);
    alert(`${drafts.length} Auftrag/Aufträge erfolgreich an das ERP-System übermittelt (Simulation).`);

    // Clear drafts
    setDrafts([]);
    localStorage.removeItem(DYNAMIC_FORM_DRAFTS);
  };

  const renderField = (field) => {
    const { id, label, type } = field;
    const value = formValues[id] || '';

    switch (type) {
      case 'text':
      case 'number':
        return (
          <TextField
            key={id}
            fullWidth
            margin="normal"
            id={id}
            name={id}
            label={label}
            type={type}
            value={value}
            onChange={handleInputChange}
          />
        );
      case 'select':
        let options = field.options;
        if (id === 'product') {
          options = productOptions;
        }

        return (
          <FormControl key={id} fullWidth margin="normal" disabled={id === 'product' && !formValues.productCategory}>
            <InputLabel>{label}</InputLabel>
            <Select
              name={id}
              value={value}
              label={label}
              onChange={handleInputChange}
            >
              <MenuItem value=""><em>-- Bitte wählen --</em></MenuItem>
              {options.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );
      default:
        return null;
    }
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mt: 4 }}>
        <Typography variant="h5" gutterBottom>Neuer Auftrag</Typography>
        <Box component="form" noValidate autoComplete="off">
            {formConfig.fields.map(field => renderField(field))}
            <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={6}>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<SaveIcon />}
                        onClick={handleSaveDraft}
                        disabled={!formValues.customerName || !formValues.product}
                    >
                        Entwurf speichern
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <Button
                        fullWidth
                        variant="contained"
                        startIcon={<Badge badgeContent={drafts.length} color="secondary"><SendIcon /></Badge>}
                        onClick={handleSync}
                    >
                        Senden & Synchronisieren
                    </Button>
                </Grid>
            </Grid>
        </Box>
    </Paper>
  );
};

export default DynamicForm;