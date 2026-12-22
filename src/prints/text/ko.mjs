// 포스터, 데스크 매트, 마우스 패드, A4 인쇄물 페이지와 인쇄물 위 문구의 한국어 텍스트입니다.
export default {
  title: '벽과 책상 위의 Rattle',
  description:
    'Rattle 요약표를 포스터, 데스크 매트, 마우스 패드, 종이 한 장으로 만나 보세요. 스타일을 골라 다운로드하고 인쇄하면 끝이에요.',
  language: '언어',

  top: {
    home: '시작 페이지',
    intro:
      '요약표를 화면 밖으로 꺼내 보세요. 프린터나 인쇄소에는 PDF를, 온라인 제작 업체에는 PNG 이미지를 내려받으세요.',
    how: '인쇄 방법',
    prints: '인쇄물 목록',
    labels: { poster: '포스터', 'desk-mat': '데스크 매트', 'mouse-pad': '마우스 패드', sheet: 'A4 용지' },
  },

  styles: { bright: '밝음', dark: '어두움', plain: '단순함' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: '포스터',
    about:
      '매일 쓰는 표 15개 중 핵심 10개를 담았어요. 모니터 옆에 붙여 두세요. A2 크기인 42 × 59.4 cm(16.5 × 23.4인치)예요. A1로 크게 뽑아도 선명하고, A3에서는 글자가 작아져요. 단순 버전은 잉크를 훨씬 덜 써요.',
    names: { bright: '밝은 포스터', dark: '어두운 포스터', plain: '단순 포스터' },
    pictures: {
      bright: '황금빛 하늘 아래 갈색 암석 층 위에 표가 배치된 포스터.',
      dark: '달과 별이 뜬 밤하늘의 포스터.',
      plain: '흰 바탕에 검은 글씨의 포스터. 캐릭터와 코드에만 색이 들어가 있어요.',
    },
  },
  'desk-mat': {
    title: '데스크 매트',
    about:
      '키보드 아래 깔아 두는 전체 요약표로, 90 × 40 cm(35.4 × 15.7인치) 크기예요. 글자가 위쪽에 모여 있어 키보드를 앞쪽 가장자리에 두면 대부분 바로 읽을 수 있어요.',
    names: { bright: '밝은 데스크 매트', dark: '어두운 데스크 매트' },
    pictures: {
      bright: '아래쪽 절반에 키보드와 마우스가 놓인 밝은 데스크 매트.',
      dark: '아래쪽 절반에 키보드와 마우스가 놓인 어두운 데스크 매트.',
    },
  },
  'mouse-pad': {
    title: '마우스 패드',
    about: '약속, 표시, 이름, 논리를 23.5 × 19.7 cm(9.25 × 7.75인치)에 담았어요.',
    names: { bright: '밝은 마우스 패드', dark: '어두운 마우스 패드' },
    pictures: {
      bright: '밝은 마우스 패드: 네 개의 표와 그 아래 협곡 그림.',
      dark: '어두운 마우스 패드: 네 개의 표와 그 아래 협곡 그림.',
    },
  },
  sheet: {
    title: 'A4 용지',
    about: 'A4 한 장 양면에 요약표 전체를 담았어요. 어두운 버전은 종이보다 화면에서 더 보기 좋아요.',
    names: { bright: '밝은 A4 용지', dark: '어두운 A4 용지', plain: '단순 A4 용지' },
    pictures: { bright: '밝은 A4 용지, 첫째 쪽.', dark: '어두운 A4 용지, 첫째 쪽.', plain: '단순 A4 용지, 첫째 쪽.' },
    secondPage: '둘째 쪽.',
  },

  how: {
    title: '인쇄 방법',
    home: {
      title: '집에서',
      text: '<a href="#sheet">A4 용지</a>에서 PDF를 내려받아 양면 인쇄하세요. A4가 아니라면 “페이지에 맞추기”를 선택하세요. 포스터와 데스크 매트는 너무 커서 집에서 뽑으면 글자가 아주 작아져요.',
    },
    copyShop: {
      title: '인쇄소에서',
      text: '포스터 PDF를 가져가 A2나 A1으로 요청하세요. 미국에서는 18 × 24인치를 요청하면 돼요. 흰 여백이 생기면 그림 가장자리 5&nbsp;mm(0.2&nbsp;인치)까지 잘라 내도 글자는 하나도 잘리지 않아요.',
    },
    online: {
      title: '온라인에서',
      text: '데스크 매트와 마우스 패드 제작 사이트는 보통 이미지 파일을 받으므로 PNG를 올리세요. 비슷한 크기를 고르고 결제 전 미리보기에서 글자가 다 보이는지 확인하세요.',
    },
    colours: '종이와 천에서는 화면보다 색이 조금 차분하게 나와요. 인쇄소에서 PDF를 못 쓰면 PNG를 넘겨주세요.',
  },

  end: {
    unofficial:
      '이 사이트는 비공식입니다. Anthropic이 제작하거나 검수한 것이 아닙니다. Rattle은 막 공개된 언어라 계약 문법이 계속 바뀌므로 인쇄물의 날짜를 확인하세요.',
    code: (repository, license) =>
      `긴 코드 예제는 <a href="${repository}">공식 저장소</a> 출처입니다. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: '요약표로 가기',
    start: '시작 페이지로 가기',
  },

  onThePrints: {
    poster: {
      title: 'Rattle 포스터',
      promise: '코드의 약속을 적으세요.<br>그리고 증명하세요.',
      finePrint:
        '비공식: Anthropic이 제작하거나 검수한 것이 아닙니다. 긴 코드는 github.com/anthropics/rattle 출처입니다. Copyright 2026 Anthropic PBC, Apache License 2.0. 2026년 12월. Rattle은 막 공개되어 계약 문법이 계속 바뀝니다.',
    },
    'mouse-pad': {
      title: 'Rattle 마우스 패드',
      finePrint: '비공식: Anthropic이 제작하거나 검수한 것이 아닙니다. 2026년 12월.',
    },
    'desk-mat': {
      title: 'Rattle 데스크 매트',
      finePrint:
        '비공식: Anthropic이 제작하거나 검수한 것이 아닙니다. 긴 코드는 github.com/anthropics/rattle 출처입니다. Copyright 2026 Anthropic PBC, Apache License 2.0. 2026년 12월. Rattle은 막 공개되어 계약 문법이 계속 바뀝니다.',
    },
  },
};
