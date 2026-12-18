import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ProtectedRoute } from './components/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import {
  ForgotPasswordPage,
  SelectRolePage,
  VerifyPage,
} from './pages/auth/AuthFlowPages';

import { FarmerDashboard } from './pages/farmer/FarmerDashboard';
import { BookingsPage } from './pages/farmer/BookingsPage';
import { EquipmentMarketplace } from './pages/equipment/EquipmentMarketplace';
import { EquipmentDetail } from './pages/equipment/EquipmentDetail';

import {
  OwnerBookingsPage,
  OwnerDashboard,
  OwnerEquipmentForm,
  OwnerEquipmentList,
} from './pages/owner/OwnerPages';

import { AiAssistantPage } from './pages/modules/AiAssistantPage';
import { CropDetailPage, CropLibraryPage } from './pages/modules/CropHubPages';
import { DiseaseDetectionPage } from './pages/modules/DiseaseDetectionPage';
import { MarketPricesPage } from './pages/modules/MarketPages';
import { FarmManagementPage, WeatherPage } from './pages/modules/SmartFarmingPages';
import { SchemesPage } from './pages/modules/SchemesPages';
import {
  AdminDashboard,
  BuyerDashboard,
  ExpertDashboard,
  NotificationsPage,
  ProfilePage,
} from './pages/roles/RolePortals';

export function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route
              path="/select-role"
              element={
                <ProtectedRoute>
                  <SelectRolePage />
                </ProtectedRoute>
              }
            />

            {/* Farmer & Shared */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <FarmerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/farm" element={<ProtectedRoute><FarmManagementPage /></ProtectedRoute>} />
            <Route path="/farm/crops" element={<ProtectedRoute><FarmManagementPage /></ProtectedRoute>} />
            <Route path="/equipment" element={<EquipmentMarketplace />} />
            <Route path="/equipment/:id" element={<EquipmentDetail />} />
            <Route path="/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
            <Route path="/bookings/:id" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
            <Route path="/ai-assistant" element={<ProtectedRoute><AiAssistantPage /></ProtectedRoute>} />
            <Route path="/ai-history" element={<ProtectedRoute><AiAssistantPage /></ProtectedRoute>} />
            <Route path="/crop-library" element={<CropLibraryPage />} />
            <Route path="/crop-library/:id" element={<CropDetailPage />} />
            <Route path="/crop-comparison" element={<CropLibraryPage />} />
            <Route path="/disease-detection" element={<ProtectedRoute><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path="/disease-results/:id" element={<ProtectedRoute><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path="/disease-history" element={<ProtectedRoute><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path="/markets" element={<MarketPricesPage />} />
            <Route path="/markets/history" element={<MarketPricesPage />} />
            <Route path="/buyers" element={<BuyerDashboard />} />
            <Route path="/produce" element={<BuyerDashboard />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/soil-health" element={<WeatherPage />} />
            <Route path="/irrigation" element={<WeatherPage />} />
            <Route path="/farm-activities" element={<ProtectedRoute><FarmManagementPage /></ProtectedRoute>} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/schemes/:id" element={<SchemesPage />} />
            <Route path="/scheme-eligibility" element={<SchemesPage />} />
            <Route path="/scheme-applications" element={<ProtectedRoute><SchemesPage /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/support" element={<AboutPage />} />

            {/* Equipment Owner */}
            <Route
              path="/owner/dashboard"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/equipment"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/equipment/add"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/equipment/:id/edit"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/bookings"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerBookingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/availability"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/earnings"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/reviews"
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Expert */}
            <Route
              path="/expert/dashboard"
              element={
                <ProtectedRoute allowedRoles={['expert']}>
                  <ExpertDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/expert/consultations" element={<ProtectedRoute allowedRoles={['expert']}><ExpertDashboard /></ProtectedRoute>} />
            <Route path="/expert/disease-reviews" element={<ProtectedRoute allowedRoles={['expert']}><ExpertDashboard /></ProtectedRoute>} />
            <Route path="/expert/profile" element={<ProtectedRoute allowedRoles={['expert']}><ProfilePage /></ProtectedRoute>} />

            {/* Buyer */}
            <Route
              path="/buyer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/buyer/produce" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path="/buyer/enquiries" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path="/buyer/profile" element={<ProtectedRoute allowedRoles={['buyer']}><ProfilePage /></ProtectedRoute>} />

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['agri_admin', 'platform_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['agri_admin', 'platform_admin']}><AdminDashboard /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
