import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryPage } from './pages/CategoryPage';
import { CountriesPage } from './pages/CountriesPage';
import { CountryPage } from './pages/CountryPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { ResumeBuilderCategoryPage } from './pages/ResumeBuilderCategoryPage';
import { InternationalResumeBuilderPage } from './pages/InternationalResumeBuilderPage';
import { CountryResumeBuilderPage } from './pages/CountryResumeBuilderPage';
import { COUNTRY_RESUME_CONFIGS } from './features/resumeBuilder/countryConfigs';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="resume-builder-tools" element={<ResumeBuilderCategoryPage />} />
          <Route path="resume-builder" element={<InternationalResumeBuilderPage />} />
          {COUNTRY_RESUME_CONFIGS.map((c) => (
            <Route
              key={c.slug}
              path={`${c.slug}/resume-builder`}
              element={<CountryResumeBuilderPage countrySlug={c.slug} />}
            />
          ))}
          <Route path="tools" element={<AllToolsPage />} />
          <Route path="tools/:toolSlug" element={<ToolDetailPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="category/:categorySlug" element={<CategoryPage />} />
          <Route path="countries" element={<CountriesPage />} />
          <Route path="country/:countrySlug" element={<CountryPage />} />
          <Route path="saved" element={<SavedToolsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
