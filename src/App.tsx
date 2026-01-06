import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, AppBar, Toolbar, Typography, IconButton, Box, Fab } from '@mui/material';
import { Notifications, Home as HomeIcon } from '@mui/icons-material';
import { useState } from 'react';
import { theme } from './theme';
import Home from './pages/Home';
import Scan from './pages/Scan';
import Results from './pages/Results';
import History from './pages/History';
import Chatbot from './pages/Chatbot';
import ReminderModal from './components/ReminderModal';
import { useStore } from './store/useStore';

function App() {
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const isOnline = useStore((state) => state.isOnline);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <AppBar position="static">
            <Toolbar>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="home"
                href="/"
                sx={{ mr: 2 }}
              >
                <HomeIcon />
              </IconButton>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                SmartGarden
              </Typography>
              {!isOnline && (
                <Typography variant="body2" sx={{ mr: 2, opacity: 0.8 }}>
                  Offline
                </Typography>
              )}
            </Toolbar>
          </AppBar>

          <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/scan" element={<Scan />} />
              <Route path="/results" element={<Results />} />
              <Route path="/history" element={<History />} />
              <Route path="/chatbot" element={<Chatbot />} />
            </Routes>
          </Box>

          {/* Floating Action Button for Reminders */}
          <Fab
            color="secondary"
            aria-label="add reminder"
            sx={{
              position: 'fixed',
              bottom: 16,
              right: 16,
            }}
            onClick={() => setReminderModalOpen(true)}
          >
            <Notifications />
          </Fab>

          <ReminderModal
            open={reminderModalOpen}
            onClose={() => setReminderModalOpen(false)}
          />
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

