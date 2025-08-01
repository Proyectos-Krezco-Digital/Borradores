
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import { CURRENT_USER } from './constants';
import type { User } from './types';
import PanelGeneralPage from './pages/PanelGeneralPage';
import ConsultoriosPage from './pages/ConsultoriosPage';
import PatientListView from './pages/PatientListView';
import PatientDetailView from './pages/PatientDetailView';
import CreatePatientVoiceView from './pages/CreatePatientVoiceView';
import CreatePatientFormView from './pages/CreatePatientFormView';

const PrivateRoute: React.FC<{ isAuthenticated: boolean; children: React.ReactElement }> = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const user: User = CURRENT_USER;

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="bg-background min-h-screen font-sans text-text-primary antialiased">
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route
          path="/*"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <DashboardPage user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        >
          <Route path="panel-general" element={<PanelGeneralPage />} />
          <Route path="consultorios" element={<ConsultoriosPage user={user} />} />
          <Route path="pacientes">
            <Route index element={<PatientListView />} />
            <Route path="crear-formulario" element={<CreatePatientFormView />} />
            <Route path="crear-voz" element={<CreatePatientVoiceView />} />
            <Route path=":patientId" element={<PatientDetailView user={user} />} />
          </Route>
          <Route path="*" element={<Navigate to="/panel-general" replace />} />
        </Route>
        <Route path="*" element={<Navigate to={isAuthenticated ? "/panel-general" : "/login"} />} />
      </Routes>
    </div>
  );
}

export default App;
