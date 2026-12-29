import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BlocksListPage, BlockDetailPage } from './pages/BlocksPages';
import { VillagesDirectoryPage, VillageProfilePage, PanchayatProfilePage } from './pages/PanchayatsVillagesPages';
import { RepresentativesListPage, RepresentativeDetailPage } from './pages/RepresentativesPages';
import { HospitalsListPage, HospitalDetailPage } from './pages/HospitalsPages';
import { AdministrationPage, PoliceDirectoryPage, CyberCellPage } from './pages/AdminOfficersPolicePages';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { RationDealersPage } from './pages/RationDealersPage';
import { GalleryPage } from './pages/GalleryPage';
import { LiveNewsPage, ReportersPage, EatShopPage, EventsPage } from './pages/PortalExtensionsPages';
import { EducationDirectoryEnhancedPage, EducationDetailPage, PersonalitiesPage } from './pages/EducationAndPersonalitiesPages';
import {
  HelplinesPage,
  BusinessDirectoryPage,
  TourismListPage,
  TourismDetailPage,
  SchemesAndNewsPage,
  SearchPage,
  DataSourcesPage,
} from './pages/ServicesPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/news" element={<LiveNewsPage />} />
              <Route path="/reporters" element={<ReportersPage />} />
              <Route path="/eat-shop" element={<EatShopPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/blocks" element={<BlocksListPage />} />
              <Route path="/blocks/:slug" element={<BlockDetailPage />} />
              <Route path="/panchayats" element={<VillagesDirectoryPage />} />
              <Route path="/panchayats/:slug" element={<PanchayatProfilePage />} />
              <Route path="/villages" element={<VillagesDirectoryPage />} />
              <Route path="/villages/:slug" element={<VillageProfilePage />} />
              <Route path="/representatives" element={<RepresentativesListPage />} />
              <Route path="/representatives/:slug" element={<RepresentativeDetailPage />} />
              <Route path="/hospitals" element={<HospitalsListPage />} />
              <Route path="/hospitals/:slug" element={<HospitalDetailPage />} />
              <Route path="/administration" element={<AdministrationPage />} />
              <Route path="/departments" element={<DepartmentsPage />} />
              <Route path="/ration-dealers" element={<RationDealersPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/police" element={<PoliceDirectoryPage />} />
              <Route path="/police/cyber-cell" element={<CyberCellPage />} />
              <Route path="/helplines" element={<HelplinesPage />} />
              <Route path="/education" element={<EducationDirectoryEnhancedPage />} />
              <Route path="/education/:slug" element={<EducationDetailPage />} />
              <Route path="/personalities" element={<PersonalitiesPage />} />
              <Route path="/directory" element={<BusinessDirectoryPage />} />
              <Route path="/tourism" element={<TourismListPage />} />
              <Route path="/tourism/:slug" element={<TourismDetailPage />} />
              <Route path="/schemes" element={<SchemesAndNewsPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/sources" element={<DataSourcesPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
