import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';

const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const AiPage = lazy(() => import('./pages/AiPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage.jsx'));
const GraphicPage = lazy(() => import('./pages/GraphicPage.jsx'));
const Home = lazy(() => import('./pages/Home.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
const ObsPage = lazy(() => import('./pages/ObsPage.jsx'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage.jsx'));
const PromptsPage = lazy(() => import('./pages/PromptsPage.jsx'));
const RecipeDetailPage = lazy(() => import('./pages/RecipeDetailPage.jsx'));
const RecipesPage = lazy(() => import('./pages/RecipesPage.jsx'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage.jsx'));
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'));
const ShortformPage = lazy(() => import('./pages/ShortformPage.jsx'));
const ShortformMarketingPage = lazy(() => import('./pages/ShortformMarketingPage.jsx'));
const SiteDetailPage = lazy(() => import('./pages/SiteDetailPage.jsx'));
const SitesPage = lazy(() => import('./pages/SitesPage.jsx'));
const SourcesPage = lazy(() => import('./pages/SourcesPage.jsx'));
const TipDetailPage = lazy(() => import('./pages/TipDetailPage.jsx'));
const ToolDetailPage = lazy(() => import('./pages/ToolDetailPage.jsx'));
const ToolsPage = lazy(() => import('./pages/ToolsPage.jsx'));
const VideoPage = lazy(() => import('./pages/VideoPage.jsx'));
const CinematicPage = lazy(() => import('./pages/CinematicPage.jsx'));
const VibeCodingPage = lazy(() => import('./pages/VibeCodingPage.jsx'));
const YouTubePage = lazy(() => import('./pages/YouTubePage.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PageLoading() {
  return <div className="page-shell min-h-[55vh]" role="status"><p className="text-sm text-slate-400">콘텐츠를 불러오는 중입니다.</p></div>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-base text-slate-50">
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <div className="site-backdrop" />
      <Header />
      <ScrollToTop />
      <main id="main-content" className="relative pt-[72px]">
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai" element={<AiPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/sites" element={<SitesPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/graphic" element={<GraphicPage />} />
            <Route path="/video" element={<VideoPage />} />
            <Route path="/obs" element={<ObsPage />} />
            <Route path="/shortform" element={<ShortformPage />} />
            <Route path="/cinematic" element={<CinematicPage />} />
            <Route path="/shortform-marketing" element={<ShortformMarketingPage />} />
            <Route path="/youtube" element={<YouTubePage />} />
            <Route path="/vibe-coding" element={<VibeCodingPage />} />
            <Route path="/vibe" element={<Navigate to="/vibe-coding" replace />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/prompts" element={<PromptsPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/tools/:id" element={<ToolDetailPage />} />
            <Route path="/sites/:id" element={<SiteDetailPage />} />
            <Route path="/tips/:id" element={<TipDetailPage />} />
            <Route path="/recipes/:id" element={<RecipeDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
