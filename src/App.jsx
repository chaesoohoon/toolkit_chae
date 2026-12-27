import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ScrollManager from './components/ScrollManager.jsx';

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
const LessonsPage = lazy(() => import('./pages/LessonsPage.jsx'));
const LessonPage = lazy(() => import('./pages/LessonPage.jsx'));
const FixPage = lazy(() => import('./pages/FixPage.jsx'));
const WordsPage = lazy(() => import('./pages/WordsPage.jsx'));
const CheatsheetPage = lazy(() => import('./pages/CheatsheetPage.jsx'));
const PromptMakerPage = lazy(() => import('./pages/PromptMakerPage.jsx'));
const AiNowPage = lazy(() => import('./pages/AiNowPage.jsx'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage.jsx'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'));
const LibraryPage = lazy(() => import('./pages/LibraryPage.jsx'));
const PracticePage = lazy(() => import('./pages/PracticePage.jsx'));
const PracticeLabPage = lazy(() => import('./pages/PracticeLabPage.jsx'));
const MakePage = lazy(() => import('./pages/MakePage.jsx'));
const MakeToolPage = lazy(() => import('./pages/MakeToolPage.jsx'));
const KeysPage = lazy(() => import('./pages/KeysPage.jsx'));
const AiGuidePage = lazy(() => import('./pages/AiGuidePage.jsx'));
const AgentsPage = lazy(() => import('./pages/AgentsPage.jsx'));
const YouTubePage = lazy(() => import('./pages/YouTubePage.jsx'));

function PageLoading() {
  return <div className="page-shell min-h-[55vh]" role="status"><p className="text-sm text-muted">불러오는 중이에요.</p></div>;
}

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <Header />
      <ScrollManager />
      <main id="main-content" className="relative pt-16">
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/class" element={<LessonsPage />} />
            <Route path="/class/:id" element={<LessonPage />} />
            <Route path="/fix" element={<FixPage />} />
            <Route path="/words" element={<WordsPage />} />
            <Route path="/cheatsheet" element={<CheatsheetPage />} />
            <Route path="/prompt-maker" element={<PromptMakerPage />} />
            <Route path="/ai-now" element={<AiNowPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/:id" element={<PracticeLabPage />} />
            <Route path="/make" element={<MakePage />} />
            <Route path="/make/:id" element={<MakeToolPage />} />
            <Route path="/keys" element={<KeysPage />} />
            <Route path="/claude-chatgpt" element={<AiGuidePage />} />
            <Route path="/ai-agents" element={<AgentsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/library" element={<LibraryPage />} />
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
