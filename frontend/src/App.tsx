import React, { Suspense, lazy, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster, toast } from 'react-hot-toast';
import { ThemeProvider, Box } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import { store, useAppDispatch, useAppSelector } from './store/store';
import { useTheme } from './hooks/useTheme';

import { getCurrentUser, selectInitialLoad, selectIsAuthenticated, selectUser } from './store/slices/authSlice';
import { addNotification } from './store/slices/notificationSlice';
import useWebSocket from './hooks/useWebSocket';

// Components
import ProtectedRoute from './components/Auth/ProtectedRoute';
import LoadingSpinner from './components/Common/LoadingSpinner';
import { config, endpoints } from './config/environment';

// Pages are loaded on demand so the first visit only downloads the screen it shows
const Landing = lazy(() => import('./pages/Landing/Landing'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const Settings = lazy(() => import('./pages/Settings/Settings'));
const VerifyEmail = lazy(() => import('./pages/Auth/VerifyEmail'));
const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/Projects/ProjectDetailPage'));
const TeamsPage = lazy(() => import('./pages/Teams/TeamsPage'));
const TeamDetailPage = lazy(() => import('./pages/Teams/TeamDetailPage'));

const InitialLoadingScreen = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <LoadingSpinner message="Initializing Application..." />
    </Box>
);

const WebSocketManager = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector(selectUser);
    const { subscribe } = useWebSocket(`${config.wsBaseUrl}${endpoints.websocket.connect}`);

    const handleIncomingNotification = useCallback((msg: any) => {
        try {
            const notification = JSON.parse(msg.body);
            dispatch(addNotification(notification));
            toast.success(notification.message, { icon: '🔔' });
        } catch (error) {
            console.error("Could not parse incoming notification:", error);
        }
    }, [dispatch]);
    
    useEffect(() => {
        let subscription: any = null;
        if (user) {
            const destination = `/user/${user.username}/queue/notifications`;
            subscription = subscribe(destination, handleIncomingNotification);
        }
        return () => { if (subscription) subscription.unsubscribe(); };
    }, [user, subscribe, handleIncomingNotification]);

    return null;
};

const AppContent = () => {
    const dispatch = useAppDispatch();
    const initialLoad = useAppSelector(selectInitialLoad);
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const [theme] = useTheme();

    useEffect(() => {
        if (store.getState().auth.initialLoad === 'idle') {
            dispatch(getCurrentUser());
        }
    }, [dispatch]);
    
    if (initialLoad === 'idle' || initialLoad === 'loading') {
        return <InitialLoadingScreen />;
    }
    
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Toaster position="bottom-right" reverseOrder={false} />
            <Router>
                {isAuthenticated && <WebSocketManager />}
                <Suspense fallback={<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}><LoadingSpinner message="Loading..." /></Box>}>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/verify-email" element={<VerifyEmail />} />
                    
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                    
                    <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
                    <Route path="/projects/:projectId" element={<ProtectedRoute><ProjectDetailPage /></ProtectedRoute>} />

                    <Route path="/teams" element={<ProtectedRoute><TeamsPage /></ProtectedRoute>} />
                    <Route path="/teams/:teamId" element={<ProtectedRoute><TeamDetailPage /></ProtectedRoute>} />
                    
                    <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} />} />
                </Routes>
                </Suspense>
            </Router>
        </ThemeProvider>
    );
};

const App = () => (
    <Provider store={store}>
        <AppContent />
    </Provider>
);

export default App;