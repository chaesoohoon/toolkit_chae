/** @type {import('tailwindcss').Config} */
// 색 이름에 base, sm, lg 같은 글자 크기 이름을 쓰지 않는다. text-base가 글자색으로 바뀌어 제목이 사라진 적이 있다.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F8F3', // 바탕 종이색
        panel: '#FCFCF8', // 넓은 판
        card: '#FFFFFF', // 카드
        ink: '#222620', // 제목과 본문
        soft: '#3D443A', // 긴 본문
        muted: '#565E52', // 보조 설명
        faint: '#686F63', // 날짜, 작은 표시
        accent: '#456722', // 링크와 강조 글자
        lime: '#C9F451', // 누르는 버튼 바탕
        limedeep: '#B7E43B',
        violet: '#5F48A0',
        warn: '#8A5600',
        danger: '#A83240',
      },
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'system-ui', 'sans-serif'],
      },
      // 휴대폰에서도 읽히도록 작은 글자를 한 단계씩 키웠다.
      fontSize: { xs: ['0.875rem', '1.4rem'], sm: ['0.97rem', '1.6rem'] },
      boxShadow: {
        glow: '0 1px 0 rgba(34, 38, 32, 0.04)',
        violet: '0 8px 18px rgba(48, 65, 24, 0.08)',
      },
    },
  },
  plugins: [],
};
