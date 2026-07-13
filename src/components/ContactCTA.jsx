import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContactCTA({ compact = false, title = 'AI · 디자인 · 영상 · 바이브코딩 교육이 필요하신가요?' }) {
  return (
    <section className={`contact-band ${compact ? 'p-5 md:p-6' : 'p-6 md:p-10'}`} aria-labelledby="contact-cta-title">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow"><Mail className="h-4 w-4" /> Education & Project</p>
          <h2 id="contact-cta-title" className={`${compact ? 'text-xl' : 'text-2xl md:text-3xl'} mt-3 font-extrabold text-white`}>
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            강의, 교육과정, 기관 출강, 실무 프로젝트와 관련한 내용을 정리해 보내주세요.
          </p>
        </div>
        <Link className="btn-primary shrink-0" to="/contact">
          채수훈에게 문의하기 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
