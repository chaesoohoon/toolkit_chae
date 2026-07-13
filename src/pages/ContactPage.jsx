import { Check, Clipboard, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageMeta from '../components/PageMeta.jsx';
import { CONTACT_EMAIL, contactTypes } from '../data/siteConfig.js';
import { createMailtoLink, formatContactBody, submitContact } from '../services/contactService.js';

const initialValues = { name: '', email: '', phone: '', type: '', people: '', schedule: '', budget: '', subject: '', message: '', agree: false };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = '이름 또는 기관명을 입력해 주세요.';
  if (!values.email.trim()) errors.email = '회신받을 이메일을 입력해 주세요.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = '이메일 형식을 확인해 주세요.';
  if (!values.type) errors.type = '문의 유형을 선택해 주세요.';
  if (!values.subject.trim()) errors.subject = '문의 제목을 입력해 주세요.';
  if (values.message.trim().length < 10) errors.message = '상세 내용을 10자 이상 입력해 주세요.';
  if (!values.agree) errors.agree = '문의 처리를 위한 개인정보 제공에 동의해 주세요.';
  return errors;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const element = document.createElement('textarea');
  element.value = text;
  element.style.position = 'fixed';
  element.style.opacity = '0';
  document.body.appendChild(element);
  element.select();
  document.execCommand('copy');
  element.remove();
}

function FieldError({ id, children }) {
  return children ? <p id={id} className="field-error" role="alert">{children}</p> : null;
}

export default function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState('');
  const mailto = useMemo(() => createMailtoLink({ ...values, type: values.type || '문의', name: values.name || '방문자' }), [values]);

  const update = (event) => {
    const { name, type, value, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
    setNotice('');
  };

  const flashCopied = (key) => {
    setCopied(key);
    window.setTimeout(() => setCopied(''), 1600);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setBusy(true);
    try {
      const result = await submitContact(values);
      setNotice(result.method === 'mailto'
        ? '기본 메일 앱을 열었습니다. 받는 사람과 내용을 확인한 뒤 메일 앱에서 전송해 주세요.'
        : '연결된 문의 서비스로 전송되었습니다.');
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setNotice('');
  };

  return (
    <div className="page-shell">
      <PageMeta title="문의하기" description="채수훈 클래스 AI·디자인·영상·바이브코딩 교육 및 프로젝트 문의" />
      <section className="page-hero pb-8">
        <p className="eyebrow"><Mail className="h-4 w-4" /> Contact</p>
        <h1>채수훈에게 문의하기</h1>
        <p>AI · 디자인 · 영상 · 바이브코딩 교육 및 프로젝트 문의를 남겨주세요.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn-outline" href={`mailto:${CONTACT_EMAIL}`}><Mail className="h-4 w-4" />{CONTACT_EMAIL}</a>
          <button className="btn-state" type="button" onClick={async () => { await copyText(CONTACT_EMAIL); flashCopied('email'); }}>
            {copied === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied === 'email' ? '복사됨' : '이메일 주소 복사'}
          </button>
        </div>
      </section>

      <section className="section-gap">
        <h2 className="sr-only">문의 유형</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {contactTypes.slice(0, 7).map((type) => (
            <button key={type} type="button" className={`contact-type ${values.type === type ? 'contact-type-active' : ''}`} onClick={() => setValues((current) => ({ ...current, type }))}>
              {type}
            </button>
          ))}
        </div>
      </section>

      <section className="section-gap grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <form className="form-panel" noValidate onSubmit={handleSubmit}>
          <div className="mb-7"><h2 className="text-2xl font-bold text-white">문의 내용 작성</h2><p className="mt-2 text-sm leading-7 text-slate-400"><span className="text-blue-300">*</span> 표시는 필수 입력입니다.</p></div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="field-label" htmlFor="name">이름 또는 기관명 <span>*</span><input id="name" name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} /><FieldError id="name-error">{errors.name}</FieldError></label>
            <label className="field-label" htmlFor="email">회신받을 이메일 <span>*</span><input id="email" name="email" type="email" value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} /><FieldError id="email-error">{errors.email}</FieldError></label>
            <label className="field-label" htmlFor="phone">연락처 <small>선택</small><input id="phone" name="phone" type="tel" value={values.phone} onChange={update} /></label>
            <label className="field-label" htmlFor="type">문의 유형 <span>*</span><select id="type" name="type" value={values.type} onChange={update} aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? 'type-error' : undefined}><option value="">선택해 주세요</option>{contactTypes.map((type) => <option key={type}>{type}</option>)}</select><FieldError id="type-error">{errors.type}</FieldError></label>
            <label className="field-label" htmlFor="people">예상 교육 인원 <small>선택</small><select id="people" name="people" value={values.people} onChange={update}><option value="">선택해 주세요</option>{['1:1 또는 소수', '5~10명', '11~20명', '21~40명', '41명 이상', '협의 필요'].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="field-label" htmlFor="schedule">희망 일정 <small>선택</small><input id="schedule" name="schedule" value={values.schedule} onChange={update} placeholder="예: 2026년 9월, 평일 오후" /></label>
            <label className="field-label md:col-span-2" htmlFor="budget">예산 범위 <small>선택</small><select id="budget" name="budget" value={values.budget} onChange={update}><option value="">선택해 주세요</option>{['협의 필요', '50만원 미만', '50~100만원', '100~300만원', '300만원 이상'].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="field-label md:col-span-2" htmlFor="subject">문의 제목 <span>*</span><input id="subject" name="subject" value={values.subject} onChange={update} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} /><FieldError id="subject-error">{errors.subject}</FieldError></label>
            <label className="field-label md:col-span-2" htmlFor="message">상세 내용 <span>*</span><textarea id="message" name="message" rows="8" value={values.message} onChange={update} placeholder="교육 대상, 원하는 결과, 현재 상황을 함께 적어주시면 확인에 도움이 됩니다." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} /><FieldError id="message-error">{errors.message}</FieldError></label>
          </div>
          <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-300" htmlFor="agree"><input id="agree" name="agree" type="checkbox" checked={values.agree} onChange={update} className="mt-1 h-5 w-5" /><span>문의 회신을 위해 입력한 개인정보를 이메일로 제공하는 것에 동의합니다. <span className="text-blue-300">*</span></span></label>
          <FieldError id="agree-error">{errors.agree}</FieldError>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn-primary" type="submit" disabled={busy}><Send className="h-4 w-4" />{busy ? '처리 중…' : '메일 앱에서 문의 보내기'}</button>
            <button className="btn-outline" type="button" onClick={async () => { await copyText(formatContactBody(values)); flashCopied('content'); }}><Clipboard className="h-4 w-4" />{copied === 'content' ? '내용 복사됨' : '문의 내용 복사'}</button>
            <button className="btn-quiet" type="button" onClick={reset}><RotateCcw className="h-4 w-4" />폼 초기화</button>
          </div>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="info-panel"><h2 className="font-bold text-white">전송 방식 안내</h2><p className="mt-3 text-sm leading-7 text-slate-400">현재는 서버에 저장하지 않고 기본 이메일 프로그램을 엽니다. 메일 앱에서 받는 사람과 내용을 확인한 뒤 직접 전송해 주세요.</p></div>
          <div className="info-panel"><h2 className="font-bold text-white">메일 앱이 열리지 않나요?</h2><p className="mt-3 text-sm leading-7 text-slate-400">문의 내용을 복사해 사용 중인 이메일 서비스에 붙여넣거나 아래 버튼으로 직접 메일을 작성할 수 있습니다.</p><a className="btn-outline mt-4 w-full" href={mailto}><Mail className="h-4 w-4" />직접 이메일 보내기</a></div>
        </aside>
      </section>
    </div>
  );
}
