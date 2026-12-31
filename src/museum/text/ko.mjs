// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: '소프트웨어 버그 박물관',
  description: '실제로 일어난 장애 네 건을 살펴보세요. 입력을 바꿔 약속을 깨뜨리고 수정안을 시험해 보세요.',
  intro: '실제 장애 네 건을 계약으로 찾아낼 수 있을까요?',
  open: '박물관 둘러보기',
  home: 'Rattlify로 돌아가기',
  language: '언어',
  theme: '라이트/다크 모드 전환',
  share: '공유',
  close: '닫기',
  gallery: '전시물 선택',
  exhibit: (n) => `전시물 ${n}`,
  run: '직접 해 보기',
  fail: '약속 위반',
  pass: '약속 지킴',
  skip: '호출 제외',
  fix: '수정안 시험',
  undo: '수정 취소',
  reset: '예제 초기화',
  playground: '실험실에서 열기',
  draft: '박물관 예제',
  next: '다음 전시물',
  first: '첫 전시물',
  decrease: '입력값 줄이기',
  increase: '입력값 늘리기',
  tiny: '단순화한 예제로 Rattlify 시뮬레이터에서 실행돼요. 실제 시스템에서는 다른 소프트웨어를 사용했어요.',
  noScript: '계약을 시험하려면 JavaScript를 켜세요.',
  badLink: '유효하지 않은 전시물 링크예요. 여기서 관람을 시작해요.',
  shareTitle: '이 전시물 공유',
  shareNote: '이 링크는 같은 입력과 코드로 전시물을 열어요. 도장은 이 브라우저에 남아요.',
  copy: '링크 복사',
  copied: '복사됨',
  fallback: '링크를 선택해서 직접 복사하세요.',
  ticket: '박물관 입장권',
  stamps: (n, total) => `도장 ${total}개 중 ${n}개`,
  earned: '도장 획득',
  unearned: '아직 받지 못함',
  hint: '약속을 깨뜨린 뒤 같은 입력으로 문제를 고치면 도장을 받아요.',
  complete: '관람 완료!',
  finale: '버그 네 개를 모두 찾았어요. 도장 하나하나가 직접 시험하고 고친 사례를 나타내요.',
  print: '입장권 인쇄',
  revisit: '전시물로 돌아가기',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: '정수 오버플로',
      title: '너무 큰 수 하나',
      history:
        'Ariane 5의 첫 비행에서 한 값이 부호 있는 16비트 정수의 범위를 넘었어요. 동일한 변환 오류로 관성 기준 시스템 두 대가 모두 멈췄어요.',
      source: '501편 조사 보고서(PDF)',
      label: '32,700에 더할 값',
      fail: (n, result) =>
        `32,700 + ${n} = ${Number(result).toLocaleString('ko')}. 부호 있는 16비트 정수의 최댓값은 32,767이에요. 67을 넣어 보세요.`,
      skip: (n) =>
        `새 사전 조건이 변환 전에 ${(32700 + n).toLocaleString('ko')} 값을 제외해요. 호출하는 쪽에는 여전히 대안이나 더 큰 타입이 필요해요.`,
      pass: (n, result) =>
        `결과는 ${Number(result).toLocaleString('ko')}입니다. 범위 안에 들어와요. 한도를 넘으려면 67보다 큰 값을 넣어 보세요.`,
      note: 'u64로 값을 계산하고 변환 범위의 상한만 모델링해요.',
    },
    mars: {
      name: 'Mars Climate Orbiter 탐사선',
      topic: '단위 불일치',
      title: '빠진 단위 변환',
      history:
        '지상 소프트웨어가 추진기의 충격량을 파운드힘·초 단위로 보냈어요. 항법 시스템은 뉴턴·초를 예상해서 효과를 실제의 약 4.45분의 1로 계산했어요. NASA는 궤도선을 잃었어요.',
      source: 'NASA 사고 보고서(PDF)',
      label: '충격량(lbf·s)',
      fail: (n, result, want) =>
        `${n} lbf·s를 ${result} N·s로 읽으면 충격량이 너무 작아져요. 모델이 기대하는 값은 ${want} N·s예요.`,
      pass: (n, want) =>
        n === 0
          ? '0은 두 단위에서 같아요. 차이를 보려면 양의 충격량을 넣어 보세요.'
          : `이제 함수는 ${n} lbf·s를 약 ${want} N·s로 변환해요. 단위가 일치해요.`,
      note: '계수의 근삿값으로 445 / 100을 쓰고 모델에서 반올림이 필요 없도록 20의 배수만 사용해요.',
    },
    azure: {
      name: 'Windows Azure',
      topic: '윤일',
      title: '존재하지 않은 날짜',
      history:
        '2012년 2월 29일, Azure가 인증서 만료일을 정하려고 1년을 더했어요. 2013년 2월 29일은 존재하지 않아 서비스에 장애가 생겼어요.',
      source: 'Microsoft 장애 보고서',
      label: '2012년 2월의 일자',
      fail: () => `29일을 2013년에 그대로 옮기면 잘못된 날짜가 돼요. 그해 2월은 28일까지였어요.`,
      pass: (n, result) =>
        n === 29
          ? '모델은 그달의 마지막 유효 날짜인 2013년 2월 28일을 사용해요.'
          : `2월 ${result}일은 두 해 모두 있어요. 29일을 넣어 보세요.`,
      note: '여기서는 마지막 유효 날짜를 골랐어요. 다른 만료 정책이라면 3월 1일을 선택할 수도 있어요.',
    },
    s3: {
      name: 'Amazon S3',
      topic: '용량 한계',
      title: '가동 서버 부족',
      history:
        '버지니아 북부에서 유지 보수 중 잘못된 입력으로 계획보다 많은 서버가 오프라인이 됐어요. S3 하위 시스템 두 개가 재시작하면서 서비스가 중단됐어요.',
      source: 'AWS 장애 보고서',
      label: '오프라인으로 전환할 서버 수',
      fail: (n, result) => `12대 중 ${n}대를 끄면 ${result}대가 남아요. 이 예제는 최소 4대가 가동되어야 해요.`,
      pass: (n, result) => `12대 중 ${result}대가 계속 가동돼요. 8대보다 많이 꺼 보세요.`,
      skip: (n) => `사전 조건이 ${n}대를 끄려는 요청을 막아요. 호출자는 12대 중 적어도 4대를 온라인 상태로 둬야 해요.`,
      note: '서버 수는 예시예요. AWS는 사고 후 최소 용량 검사를 추가했어요.',
    },
  },
};
