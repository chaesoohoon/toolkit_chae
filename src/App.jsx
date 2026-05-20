import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import AiPage from './pages/AiPage.jsx';
import GraphicPage from './pages/GraphicPage.jsx';
import Home from './pages/Home.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import PromptsPage from './pages/PromptsPage.jsx';
import RecipeDetailPage from './pages/RecipeDetailPage.jsx';
import RecipesPage from './pages/RecipesPage.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import SiteDetailPage from './pages/SiteDetailPage.jsx';
import SitesPage from './pages/SitesPage.jsx';
import SourcesPage from './pages/SourcesPage.jsx';
import TipDetailPage from './pages/TipDetailPage.jsx';
import ToolDetailPage from './pages/ToolDetailPage.jsx';
import ToolsPage from './pages/ToolsPage.jsx';
import VideoPage from './pages/VideoPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-base text-slate-50">
      <div className="site-backdrop" />
      <Header />
      <main className="relative pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai" element={<AiPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/sites" element={<SitesPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/graphic" element={<GraphicPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/recipes" element={<RecipesPage />} />
          <Route path="/prompts" element={<PromptsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/tools/:id" element={<ToolDetailPage />} />
          <Route path="/sites/:id" element={<SiteDetailPage />} />
          <Route path="/tips/:id" element={<TipDetailPage />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
