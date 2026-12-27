import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Maker from '../components/make/index.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { getMaker } from '../data/labs.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function MakeToolPage() {
  const { id } = useParams();
  const maker = getMaker(id);
  if (!maker) return <NotFoundPage />;
  return <div className="page-shell make-page"><PageMeta title={maker.title} description={maker.summary} /><Link to="/make" className="back-link"><ArrowLeft className="h-4 w-4" />바로 쓰는 도구</Link><header className="lab-head"><h1>{maker.title}</h1><p>{maker.summary}</p></header><Maker id={maker.id} /></div>;
}
