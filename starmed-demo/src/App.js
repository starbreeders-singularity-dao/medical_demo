import React from 'react';
import { AppBar, Toolbar, Typography, Container, CssBaseline } from '@mui/material';
import DynamicForm from './DynamicForm';

function App() {
  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            starMed Demo
          </Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 2 }} maxWidth="md">
        <DynamicForm />
      </Container>
    </>
  );
}

export default App;