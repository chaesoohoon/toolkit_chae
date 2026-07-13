import { CONTACT_EMAIL } from '../data/siteConfig.js';

const fieldLabels = [
  ['name', '이름 또는 기관명'],
  ['email', '회신 이메일'],
  ['phone', '연락처'],
  ['type', '문의 유형'],
  ['people', '예상 인원'],
  ['schedule', '희망 일정'],
  ['budget', '예산 범위'],
  ['subject', '문의 제목'],
  ['message', '상세 문의'],
];

export function formatContactBody(values) {
  return fieldLabels
    .map(([key, label]) => `${label}: ${values[key]?.trim() || '미입력'}`)
    .join('\n');
}

export function createMailtoLink(values) {
  const subject = `[채수훈 클래스 문의] ${values.type} - ${values.name}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatContactBody(values))}`;
}

export async function submitContact(values) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (!response.ok) throw new Error('문의 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    return { method: 'api' };
  }

  window.location.href = createMailtoLink(values);
  return { method: 'mailto' };
}
