// File Path: frontend/src/pages/Landing/Landing.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Button,
  useTheme, AppBar, Toolbar, IconButton
} from '@mui/material';
import { alpha } from '@mui/material/styles'; // <-- THIS IS THE CRITICAL FIX
import {
  ArrowForward as ArrowForwardIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '../../store/store';
import { selectEffectiveTheme, toggleTheme } from '../../store/slices/themeSlice';

const Landing: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector(selectEffectiveTheme);

  const handleGetStarted = () => navigate('/register');
  const handleSignIn = () => navigate('/login');
  const handleThemeToggle = () => dispatch(toggleTheme());

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, color: theme.palette.text.primary }}>
      <AppBar position="sticky" elevation={0} sx={{ backgroundColor: alpha(theme.palette.background.paper, 0.8), backdropFilter: 'blur(20px)', borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Toolbar>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700, background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Collabris</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={handleThemeToggle} color="inherit">
              {currentTheme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <Button color="inherit" onClick={handleSignIn} sx={{ textTransform: 'none', display: { xs: 'none', sm: 'inline-flex' } }}>Sign In</Button>
            <Button variant="contained" onClick={handleGetStarted} sx={{ textTransform: 'none', background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', '&:hover': { background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%)' } }}>Get Started</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center', py: { xs: 8, md: 12 } }}>
          <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, fontWeight: 800, mb: 2, background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Collaborate Smarter, Achieve More</Typography>
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 4, maxWidth: '700px', mx: 'auto' }}>The ultimate platform for modern teams. Manage projects, communicate in real-time, and drive success together.</Typography>
          <Button variant="contained" size="large" endIcon={<ArrowForwardIcon />} onClick={handleGetStarted} sx={{ px: 5, py: 1.5, fontSize: '1.1rem', background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', '&:hover': { background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%)' } }}>Get Started for Free</Button>
        </Container>
      </motion.div>
    </Box>
  );
};

export default Landing;