import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { NotFoundPage } from './pages/NotFoundPage';
import { ROUTES } from './routes';

import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import {
  ForgotPasswordPage,
  SelectRolePage,
  UpdatePasswordPage,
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
            <Route path={ROUTES.home} element={<LandingPage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.login} element={<LoginPage />} />
            <Route path={ROUTES.register} element={<RegisterPage />} />
            <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.updatePassword} element={<UpdatePasswordPage />} />
            <Route path={ROUTES.verify} element={<VerifyPage />} />
            <Route
              path={ROUTES.selectRole}
              element={
                <ProtectedRoute>
                  <SelectRolePage />
                </ProtectedRoute>
              }
            />

            {/* Farmer & Shared */}
            <Route
              path={ROUTES.dashboard}
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path={ROUTES.farm} element={<ProtectedRoute allowedRoles={['farmer']}><FarmManagementPage /></ProtectedRoute>} />
            <Route path={ROUTES.farmCrops} element={<ProtectedRoute allowedRoles={['farmer']}><FarmManagementPage /></ProtectedRoute>} />
            <Route path={ROUTES.equipment} element={<EquipmentMarketplace />} />
            <Route path={ROUTES.equipmentDetailRoute} element={<EquipmentDetail />} />
            <Route path={ROUTES.bookings} element={<ProtectedRoute allowedRoles={['farmer']}><BookingsPage /></ProtectedRoute>} />
            <Route path={ROUTES.bookingDetailRoute} element={<ProtectedRoute allowedRoles={['farmer']}><BookingsPage /></ProtectedRoute>} />
            <Route path={ROUTES.aiAssistant} element={<ProtectedRoute><AiAssistantPage /></ProtectedRoute>} />
            <Route path={ROUTES.aiHistory} element={<ProtectedRoute><AiAssistantPage /></ProtectedRoute>} />
            <Route path={ROUTES.cropLibrary} element={<CropLibraryPage />} />
            <Route path={ROUTES.cropDetailRoute} element={<CropDetailPage />} />
            <Route path={ROUTES.cropComparison} element={<CropLibraryPage />} />
            <Route path={ROUTES.diseaseDetection} element={<ProtectedRoute allowedRoles={['farmer']}><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path={ROUTES.diseaseResultRoute} element={<ProtectedRoute allowedRoles={['farmer']}><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path={ROUTES.diseaseHistory} element={<ProtectedRoute allowedRoles={['farmer']}><DiseaseDetectionPage /></ProtectedRoute>} />
            <Route path={ROUTES.markets} element={<MarketPricesPage />} />
            <Route path={ROUTES.marketHistory} element={<MarketPricesPage />} />
            <Route path={ROUTES.buyers} element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.produce} element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.weather} element={<WeatherPage />} />
            <Route path={ROUTES.soilHealth} element={<WeatherPage />} />
            <Route path={ROUTES.irrigation} element={<WeatherPage />} />
            <Route path={ROUTES.farmActivities} element={<ProtectedRoute allowedRoles={['farmer']}><FarmManagementPage /></ProtectedRoute>} />
            <Route path={ROUTES.schemes} element={<SchemesPage />} />
            <Route path={ROUTES.schemeDetailRoute} element={<SchemesPage />} />
            <Route path={ROUTES.schemeEligibility} element={<SchemesPage />} />
            <Route path={ROUTES.schemeApplications} element={<ProtectedRoute><SchemesPage /></ProtectedRoute>} />
            <Route path={ROUTES.notifications} element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
            <Route path={ROUTES.profile} element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path={ROUTES.settings} element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path={ROUTES.support} element={<AboutPage />} />

            {/* Equipment Owner */}
            <Route
              path={ROUTES.ownerDashboard}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerEquipment}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentList />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerEquipmentAdd}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentForm />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerEquipmentEditRoute}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentForm />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerBookings}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerBookingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerAvailability}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerEquipmentList />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerEarnings}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ownerReviews}
              element={
                <ProtectedRoute allowedRoles={['equipment_owner']}>
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Expert */}
            <Route
              path={ROUTES.expertDashboard}
              element={
                <ProtectedRoute allowedRoles={['expert']}>
                  <ExpertDashboard />
                </ProtectedRoute>
              }
            />
            <Route path={ROUTES.expertConsultations} element={<ProtectedRoute allowedRoles={['expert']}><ExpertDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.expertDiseaseReviews} element={<ProtectedRoute allowedRoles={['expert']}><ExpertDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.expertProfile} element={<ProtectedRoute allowedRoles={['expert']}><ProfilePage /></ProtectedRoute>} />

            {/* Buyer */}
            <Route
              path={ROUTES.buyerDashboard}
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path={ROUTES.buyerProduce} element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.buyerEnquiries} element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute>} />
            <Route path={ROUTES.buyerProfile} element={<ProtectedRoute allowedRoles={['buyer']}><ProfilePage /></ProtectedRoute>} />

            {/* Admin */}
            <Route
              path={ROUTES.admin}
              element={
                <ProtectedRoute allowedRoles={['agri_admin', 'platform_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path={ROUTES.adminWildcard} element={<ProtectedRoute allowedRoles={['agri_admin', 'platform_admin']}><AdminDashboard /></ProtectedRoute>} />

            <Route path={ROUTES.notFound} element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
