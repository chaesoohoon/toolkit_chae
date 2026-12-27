import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, libraryNav, primaryNav } from '../data/siteConfig.js';
import CopyButton from './CopyButton.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-about">
          <p className="footer-name">채수훈 클래스 툴킷</p>
          <p>디자인과 AI 수업 내용을 집에서도 다시 볼 수 있게 정리했어요. 진도와 적은 글은 이 브라우저에만 저장돼요.</p>
          <p className="footer-mail"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><CopyButton text={CONTACT_EMAIL} label="이메일 복사" className="btn-state" /></p>
        </div>
        <div><h2 className="footer-title">수업 도구</h2>{primaryNav.slice(1).map((item) => <Link key={item.to} className="footer-link" to={item.to}>{item.label}</Link>)}</div>
        {libraryNav.map((group) => <div key={group.title}><h2 className="footer-title">{group.title}</h2>{group.items.map((item) => <Link key={item.to} className="footer-link" to={item.to}>{item.label}</Link>)}</div>)}
      </div>
      <p className="footer-legal">© {new Date().getFullYear()} 채수훈. 제품 이름과 상표의 권리는 각 회사에 있어요.</p>
    </footer>
  );
}
