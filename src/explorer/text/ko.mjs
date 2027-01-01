// 사례 ID, 명령어, 발췌문, 인용된 결과는 verification/에서 가져오며 그대로 유지합니다.
import { plural } from '../../shared/plural.mjs';

export default {
  title: '증명 탐색기',
  description:
    'Rattlify에 기록된 검증 사례를 검색하고, 각 사례의 소스 코드, 컴파일러 진단 메시지, 실행 명령어를 살펴보세요.',
  open: '증명 살펴보기',
  intro: (n) => `기록된 검증 ${n}건의 코드와 결과를 살펴보세요. 일부 프로그램은 일부러 실패하도록 만들었어요.`,
  home: 'Rattlify로 돌아가기',
  theme: '라이트/다크 모드 전환',
  language: '언어',
  share: '사례 공유',
  shareNote: '이 링크는 검색어나 필터 없이 선택한 사례만 바로 열어요.',
  fallback: '아래 텍스트를 선택해서 복사하세요.',
  copy: '복사',
  copied: '복사됨',
  close: '닫기',
  noScript: '검색 기능을 쓰려면 JavaScript를 켜거나 검증 보고서를 읽어 보세요.',
  badLink: '알 수 없는 사례 링크예요. 시작 예제를 대신 열었어요.',
  search: '사례, 코드, 메시지 검색',
  placeholder: '사례나 코드 검색',
  tool: '도구별 필터',
  tools: { all: '모든 도구', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: '사례 유형별 필터',
  kinds: {
    all: '모든 사례',
    proof: '증명',
    refusal: '거부 사례',
    run: '프로그램 실행',
    check: 'AnTT 검사',
    upstream: '원본 저장소',
  },
  kind: { proof: '증명', refusal: '예상된 거부', run: '프로그램 실행', check: '검사', upstream: '원본 저장소' },
  list: '사례 선택',
  browse: '목록 보기',
  count: (n) => plural('ko', n, { other: `${n}개 사례` }),
  reset: '초기화',
  none: '일치하는 사례가 없어요',
  tryAgain: '함수 이름, 강의 ID 또는 컴파일러 메시지의 단어로 검색해 보세요.',
  previous: '이전 사례',
  next: '다음 사례',
  pass: '사례 통과',
  fail: '사례 실패',
  unverified: '이 실행에서는 예제를 검증하지 못했어요.',
  refused: '컴파일러가 예상한 진단 메시지와 함께 이 코드를 거부했어요. 그래서 이 사례는 통과했어요.',
  refusedTest: '컴파일러가 소스를 거부하고 테스트가 기대한 오류 문구를 정확히 출력했기 때문에 이 테스트가 통과했어요.',
  upstream: 'Rattle이 프로젝트 전체를 검사했어요. 아래는 강좌에 실린 발췌본이에요.',
  source: '소스 코드',
  chooseFile: '파일 또는 발췌본 선택',
  copyFile: '소스 복사',
  file: {
    sample: '강좌 예제',
    mixed: '문맥 포함 예제',
    context: '이 사례를 위해 작성됨',
    copy: 'Rattle에서 복사됨',
    excerpt: '강좌 발췌본',
  },
  full: '전체 파일',
  copyNote: '실행기가 고정된 Rattle 리비전에서 이 파일을 복사해 와요. 내용은 소스 링크에서 확인할 수 있어요.',
  pathNote: '실행기가 중괄호 안의 경로를 내 Rattle 클론의 해당 폴더로 바꿔 넣어요.',
  steps: '기록된 결과',
  checks: {
    AnTT: 'AnTT 검사',
    compile: '컴파일',
    proof: '증명과 함께 빌드',
    run: '프로그램 실행',
    refusal: '컴파일러 거부',
    test: '원본 저장소 테스트',
  },
  expected: '예상',
  actual: '실제',
  outcome: { pass: '통과', fail: '실패' },
  diagnostics: '일치한 진단 메시지 줄',
  output: '정확히 일치한 출력',
  expectedOutput: '예상 출력',
  constraints: '진단 검사',
  says: '필수 패턴',
  never: '제외 패턴',
  repeat: '이 사례 재현하기',
  guide: '컴파일러 안내서',
  prepare: '새로 받은 Rattlify 작업 폴더에서 Node.js 22 이상을 사용하고 <code>npm ci</code>를 한 번 실행하세요.',
  setup:
    '컴파일러 안내서를 따라 x86-64 Linux에 Rattle과 Bazel을 설치하세요. 아래 경로를 기록된 리비전의 깨끗한 Rattle 클론 최상위 폴더로 바꾸세요.',
  rustSetup: 'Rust 컴파일러를 설치하세요. 이 사례들은 Rattle과 별도로 실행돼요.',
  anttSetup:
    'x86-64 Linux의 Rattle 빌드에서 나온 AnTT 바이너리를 사용하세요. 아래 경로를 내 Rattle 클론의 최상위 폴더로 바꾸세요.',
  warning: '이 명령은 로컬 검증 기록을 갱신해요. 이 페이지는 저장된 결과만 보여 줘요.',
  copyCommand: '명령어 복사',
  provenance: '출처와 검증 세부 정보',
  notes: '사례 메모',
  definition: '사례 정의',
  revision: 'Rattle 리비전',
  samples: '강좌 예제',
  bridge: '다리 보러 가기',
  noSample: '이 사례는 본문에 적힌 설명을 확인해요. 강의에 실린 코드 예제는 없어요.',
  upstreamSource: 'Rattle 저장소에서 테스트됨',
  report: '검증 보고서',
  record: '빌드 기록',
  results: '결과 파일',
  more: '검증 안내',
  provenanceFile: '발췌본 출처',
  replacement: (id, before, after) => `${id}에서는 실행기가 ${before}을(를) ${after}(으)로 바꿔 넣어요.`,
  names: {
    'accept-order': '딱 한도만큼',
    'accept-order-strict': '더 엄격한 주문 한도',
    'add-bonus-checked': '더하기 전에 검사하기',
    'add-bonus-plain': '두 u8 값 더하기',
    'add-bonus-requires': '호출자에게 합계 범위 요구하기',
    'add-bonus-wider': '더 큰 타입으로 더하기',
    'add-bonus-wrapping': '합계가 한 바퀴 돌게 두기',
    'add-ten': '10을 더한다는 약속',
    'answer-program': '42를 출력하는 프로그램',
    'antt-functions': 'AnTT 함수 두 개',
    'antt-sum': '합에 관한 보조정리 증명하기',
    average: '안전한 평균 구하기',
    'average-plain-body': '나누기 전에 더하기',
    'bridge-big-counter': '더 큰 다리 카운터',
    'bridge-full-counter': '꽉 찬 다리 카운터',
    'bridge-max': '더 큰 수 고르기',
    'bridge-max-swapped': 'max의 답 뒤바꾸기',
    'bridge-missing-plank': '빠진 널빤지',
    'bridge-plank-in-range': '널빤지를 범위 안에 두기',
    'clear-both-clauses': '리스트 개수를 세고 비우기',
    'clear-both-clauses-lazy': '리스트를 비우지 않고 두기',
    'clear-count-only': '개수만 약속하기',
    digits: '한계 없는 반으로 나누기',
    'digits-solved': '반으로 나누기 반복문에 한계 두기',
    'find-lazy': '아예 찾지 않는 탐색',
    'find-lazy-both-clauses': '빠진 탐색 절 추가하기',
    'hello-project': 'hello 프로젝트 빌드하기',
    'is-small': 'ltb로 비교하기',
    'is-sorted': '정렬 순서 확인하기',
    largest: '가장 큰 항목 찾기',
    'least-by-hand': 'min을 손으로 증명하기',
    'least-default-tactic': '기본 전술로 min 증명하기',
    'least-swapped': 'min의 답 뒤바꾸기',
    'pattern-any-some': '패턴 속의 이름',
    'pattern-equation': '대신 등식 쓰기',
    'pattern-equation-other': '다른 값 돌려주기',
    'rattle-bank': '은행 프로그램',
    'rattle-cancel': '취소 프로그램',
    'rattle-cards': '카드 트레이트',
    'rattle-cat': 'cat 프로그램',
    'rattle-claims': '증명 항 속의 주장',
    'rattle-clauses': '손으로 쓴 절',
    'rattle-counter': '카운터 프로그램',
    'rattle-counters': '증명 항 속의 카운터',
    'rattle-elements': '증명 항 속의 원소',
    'rattle-errors-bodies': '함수 본문의 오류',
    'rattle-errors-rs-contracts': 'Rust 방언 계약의 오류',
    'rattle-hello': 'Rattle의 hello 프로그램',
    'rattle-invariants': '증명 항 속의 불변식',
    'rattle-linear': '선형 타입',
    'rattle-operations': '연산 프로그램',
    'rattle-separate-a': '분할 컴파일',
    'rattle-slots': '손으로 쓴 슬롯',
    'rattle-stack': '스택 예제',
    'rattle-word-frequency': '단어 빈도',
    'rust-borrowing': '문자열 빌리기',
    'rust-grade': '등급 출력하기',
    'rust-moved-value': '이동된 값 빌리기',
    'rust-shapes': '도형과 Option',
    'rust-total': '금액 세 개 더하기',
    'rust-total-checked': '덧셈마다 검사하기',
    'share-two-goals': '열려 있는 목표 두 개',
    'share-with-nobody': '나눌 사람이 없을 때',
    sift: 'sift 프로젝트',
    'sift-below-append': '귀납 보조정리 추가하기',
    'sift-count-small': '더 작은 항목 세기',
    'sift-keeps-equal': '한도와 같은 항목 유지하기',
    'sift-one-goal-left': '목표 하나 남겨 두기',
    'sift-skips-positions': '한 칸씩 건너뛰기',
    'sift-without-miss': 'miss 절 빼기',
    'take-first': '맨 앞에서 꺼내기',
    'three-propositions': '세 가지 명제',
    'withdraw-below-zero': '잔액보다 많이 출금하기',
  },
  summaries: {
    'accept-order': '연습 “딱 한도만큼”에 나오는 함수를 강의에 실린 그대로 옮긴 사례예요.',
    'accept-order-strict':
      '누군가 <=를 <로 바꾼 뒤의 같은 함수예요. 강의에서는 그래도 통과한다고 설명해요. 강의에는 첫 번째 형태만 실려 있어서 여기서는 파일을 따로 적어 두었어요.',
    'add-bonus-checked': '같은 강의의 “직접 검사하기” 답안이에요.',
    'add-bonus-plain':
      '“답하는 세 가지 방법” 강의의 첫 번째 함수예요. 두 u8에 그냥 +를 쓰며 합이 범위 안에 든다는 말이 전혀 없어요.',
    'add-bonus-requires': '같은 강의의 “호출자에게 요구하기” 답안이에요.',
    'add-bonus-wider':
      '“답하는 세 가지 방법” 강의에서 말로만 소개한 네 번째 답안이에요. 두 u8을 u16으로 바꿔서 더하며, 강의에서는 오버플로가 일어날 수 없다고 설명해요.',
    'add-bonus-wrapping':
      '같은 강의의 “연산의 의미 바꾸기” 답안이에요. 강의에서는 증명할 것이 없다고 설명하므로 이 크레이트에는 증명 파일이 아예 없어요.',
    'add-ten':
      '“함수의 약속: ensures” 강의의 함수를 크레이트 하나에 단독으로 두고 기본 전술을 증명 파일로 쓴 사례예요.',
    'answer-program':
      '“패닉과 무한 반복문” 강의의 프로그램이에요. 계약이 달린 종료 보장 함수와 그 답을 출력하는 main으로 이루어져 있어요. 증명과 함께 빌드되고 42를 출력해야 해요.',
    'antt-functions':
      '“처음부터 배우는 AnTT” 강의의 함수 두 개를, 여기서 쓰는 숫자와 연산자 두 개를 가져오는 줄 아래에 둔 사례예요.',
    'antt-sum':
      '“귀납법으로 보조정리 쓰기” 강의 끝부분의 참고 설명을 AnTT만으로 옮긴 사례예요. 가져오기 줄, “리스트에 관한 명세” 강의의 sum 명세, 그리고 AnTT 공식 가이드의 보조정리가 들어 있어요. antt가 --allow-holes 없이 파일을 검사하므로 빈칸이 있으면 실패해요.',
    average: '“연습: 올바른 평균 구하기” 강의의 해답이에요.',
    'average-plain-body':
      '“연습: 올바른 평균 구하기” 강의에서 자연스럽게 떠올릴 본문에 대해 설명한 내용이에요. (a + b) / 2는 a + b가 오버플로하지 않는다는 목표를 열어 두어요. 강의에는 통과하는 본문만 실려 있어서 여기서는 파일을 따로 적어 두었어요.',
    'bridge-big-counter':
      '“다리” 페이지에서는 더 큰 카운터를 쓰고 합이 넘치지 않음을 증명한 뒤에야 Rattle이 정확히 이어서 센다고 설명해요. 여기서는 카운터가 u64이고, 함수가 호출자에게 1을 더해도 넘치지 않는다는 사실을 요구해요.',
    'bridge-full-counter':
      '“다리” 페이지의 두 번째 실수예요. 페이지에는 Rattle 코드가 실려 있지 않아요. u8 카운터에 1을 더하는데 255보다 작다는 조건이 전혀 없어요. 페이지에서는 Rattle이 거부한다고 설명해요.',
    'bridge-max':
      '“다리” 페이지에 나오는 Rattle 프로그램이에요. Rattle 공식 가이드의 예제를 페이지에서 보여 준 네 부분(코드, 약속, 뜻, 증명) 그대로 가이드 구성대로 합쳤어요. 페이지에서는 코드가 약속을 지키면 프로그램이 만들어진다고 설명해요.',
    'bridge-max-swapped':
      '“다리” 페이지의 세 번째 실수예요. max의 두 답이 바뀌어서 코드가 더 작은 수를 고르고 약속을 어겨요. 페이지에서는 Rattle이 거부한다고 설명해요. 컴파일러가 열려 있는 목표 이름을 보여 주도록 여기서는 증명을 기본 전술에 맡겼어요.',
    'bridge-missing-plank':
      '“다리” 페이지의 첫 번째 실수예요. 페이지에는 Rattle 코드가 실려 있지 않아요. 함수가 외부에서 들어온 번호로 널빤지를 읽는데 다리에 그만큼 널빤지가 있다는 보장이 전혀 없어요. 페이지에서는 Rattle이 빌드하지 않는다고 하고, “모든 덧셈은 질문이다” 강의에서는 그 목표에 리스트 이름이 붙는다고 설명해요.',
    'bridge-plank-in-range':
      '페이지가 요구하는 사실(번호가 다리 범위 안에 있음)을 추가한 같은 함수예요. 페이지에서는 실제로 있는 널빤지로 건너가기 전에 Rattle이 이 사실을 증명해야 한다고 설명해요. 절은 “함수의 요구: requires” 강의의 것을 썼어요.',
    'clear-both-clauses': '두 번째 절을 추가하고 실제로 리스트를 비우는 본문을 넣은 같은 연습 문제예요.',
    'clear-both-clauses-lazy':
      '두 절이 모두 있는 계약에 리스트를 비우지 않고 두는 본문을 붙인 사례예요. 이제 빌드는 `emptied` 절에서 실패해야 해요. 어떤 강의에도 이 함수는 실려 있지 않아서 여기서는 파일을 따로 적어 두었어요.',
    'clear-count-only':
      '“이전과 이후: now, old, new” 강의의 “빈틈 찾기” 연습이에요. 개수만 약속하는 계약에 길이만 돌려주고 리스트를 그대로 두는 본문을 붙였어요. 강의에서는 이런 함수가 통과해 버린다고 설명해요.',
    digits:
      '연습 “반으로 나누기”의 함수를 강의에 실린 그대로 옮긴 사례예요. 아직 계약, 측도, 불변식이 없어요. 이 상태에서는 한 가지 이유로 Rattle이 거부해요. count + 1이 u32에 들어간다는 말이 없기 때문이에요.',
    'digits-solved':
      '연습 “반으로 나누기”의 완전한 해답이에요. 같은 함수에 #[total], 강의에서 알려 준 측도(n 자체), 그리고 count가 넘치지 않는 이유를 말하는 불변식(count + n이 최대 start)을 넣었어요. 강의에서는 측도만 말로 묻기 때문에 여기서는 파일 전체를 적어 두었어요.',
    'find-lazy':
      '“약한 계약” 강의에서 find에 처음 시도한 계약과 그 아래에 둔 게으른 본문이에요. 강의에서는 “이 코드는 통과해 버려요.”라고 설명해요. 함수 위의 줄은 Rattle 공식 예제처럼 item_at의 뜻을 정의해요.',
    'find-lazy-both-clauses':
      '“약한 계약” 강의의 게으른 본문에 두 절이 모두 있는 실제 find 계약을 붙인 사례예요. 강의에서는 두 번째 절이 게으른 본문을 막아 준다고 설명하므로, 빌드는 `miss` 절에서 실패해야 해요. 여기서는 파일을 따로 적어 두었어요.',
    'hello-project':
      '“나만의 프로젝트 만들기” 강의의 프로젝트를 글자 하나까지 그대로 만든 사례예요. /home/you/rattle/rattle 자리에 이 컴퓨터의 경로를 넣은 MODULE.bazel 두 줄, Rattle의 .bazelversion 사본, hello/BUILD.bazel, 그리고 Rattle 자체 테스트의 프로그램이 들어 있어요. 강의의 명령어로 빌드하고 실행하면 hello가 출력되어야 해요.',
    'is-small': '같은 강의에서 ltb로 비교하는 함수예요.',
    'is-sorted':
      '“모든 덧셈은 질문이다” 강의에 실린 Rattle 저장소 출처의 함수예요. 강의에서는 이 안에 질문이 세 개 있고 셋 다 반복문에서 따라 나온다고 설명해요. 여기서는 크레이트 하나에 단독으로 두고 불변식 없이 기본 전술만 썼어요.',
    largest: '연습 “가장 큰 항목”의 함수를 강의에 실린 그대로 옮긴 사례예요. 아직 계약과 불변식이 없어요.',
    'least-by-hand':
      '같은 `least` 크레이트에서 “연습: min 검증하기” 강의의 손으로 쓴 증명을 증명 파일 전체로 사용한 사례예요.',
    'least-default-tactic':
      '“첫 번째 명세 파일 쓰기”와 “연습: min 검증하기” 강의에 나오는 `least` 크레이트예요. 코드, 명세, Bazel 파일은 강의에 실린 그대로이고, 기본 전술을 요청하는 한 줄을 증명 파일 전체로 썼어요.',
    'least-swapped':
      '“연습: min 검증하기” 강의에서 직접 해 보라고 권하는 실험이에요. `least` 크레이트에서 min의 두 분기를 뒤바꿔 더 큰 수를 돌려주게 했어요. 빌드는 `returns` 목표가 열린 채로 실패해야 해요. 본문이 강의의 것과 달라서 여기서는 파일을 따로 적어 두었어요.',
    'pattern-any-some':
      '“참인 사실 말하기”와 “오해를 부르는 계약” 강의에서 다루는 함정, 즉 패턴 속의 평범한 이름이에요. 두 함수 모두 Some(3)을 돌려주고 LIMIT은 10이지만, 강의에서는 Rattle이 경고 없이 통과시킨다고 설명해요.',
    'pattern-equation': '“참인 사실 말하기” 강의에서 그 대신 제시한 절을 실제로 상수를 돌려주는 함수에 붙인 사례예요.',
    'pattern-equation-other':
      '같은 절을 Some(3)을 돌려주는 함수에 붙인 사례예요. 등식이 패턴과 다르다는 걸 보여 주듯 빌드가 실패해야 해요. 여기서는 파일을 따로 적어 두었어요.',
    'rattle-bank':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/first_programs/bank예요. 강좌에는 이 파일들에서 세 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-cancel':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/cancel이에요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-cards':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 tests/programs/impl_trait/cards예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-cat':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/cat이에요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-claims':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 compiler/proving/proof-terms/tests/examples/claims예요. 강좌에는 이 파일들에서 두 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-clauses':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 tests/programs/by_hand/clauses예요. 강좌에는 이 파일들에서 네 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-counter':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/counter예요. 강좌에는 이 파일들에서 두 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-counters':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 compiler/proving/proof-terms/tests/examples/scalars/counters예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-elements':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 compiler/proving/proof-terms/tests/examples/elements예요. 강좌에는 이 파일들에서 두 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-errors-bodies':
      'Rattle 저장소에 있는 그대로의 tests/errors/bodies.rt 오류에 대한 Rattle 자체 테스트예요. 컴파일러가 이 파일을 거부하고 tests/errors/bodies.stderr의 문구를 정확히 출력해야만 통과해요. 강좌에는 그 문구에서 세 군데를 발췌해 실었어요.',
    'rattle-errors-rs-contracts':
      'Rattle 저장소에 있는 그대로의 tests/errors/dialect/rs_contracts.rs 오류에 대한 Rattle 자체 테스트예요. 컴파일러가 이 파일을 거부하고 tests/errors/dialect/rs_contracts.stderr의 문구를 정확히 출력해야만 통과해요. 강좌에는 그 문구에서 한 군데를 발췌해 실었어요.',
    'rattle-hello':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/hello예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-invariants':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 compiler/proving/proof-terms/tests/examples/invariants예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-linear':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/linear예요. 강좌에는 이 파일들에서 세 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-operations':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/programs/operations예요. 강좌에는 이 파일들에서 두 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rattle-separate-a':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 tests/programs/separate/a예요. 강좌에는 이 파일들에서 네 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-slots':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 tests/programs/by_hand/slots예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-stack':
      'Rattle 저장소에 있는 그대로의 자체 크레이트 tests/runner/stack이에요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 빌드는 크레이트의 계약, 증명, 타입을 검사해요.',
    'rattle-word-frequency':
      'Rattle 저장소에 있는 그대로의 자체 프로그램 tests/first_programs/word_frequency예요. 강좌에는 이 파일들에서 한 군데를 발췌해 실었어요. 첫 단계는 증명과 함께 프로그램을 빌드하고, 두 번째는 프로그램을 실행해 종료 상태와 출력을 저장소의 기대값과 대조하는 Rattle 자체 테스트예요.',
    'rust-borrowing': '&와 &mut로 문자열을 빌려주는 프로그램이에요. 출력이 그 아래 패널과 같아야 해요.',
    'rust-grade':
      '“필요한 Rust 기초” 강의의 첫 번째 프로그램을 rustc로 컴파일한 사례예요. 출력이 그 아래 패널과 글자 하나까지 같아야 해요.',
    'rust-moved-value':
      '문자열을 넘겨준 뒤에 다시 쓰려는 프로그램이에요. rustc가 바로 그 이유, 즉 이동된 값 `name`을 빌리려는 오류 E0382로 거부해야 해요.',
    'rust-shapes':
      '“필요한 Rust 기초” 강의에서 구조체, 열거형, Option을 쓰는 프로그램이에요. 출력이 그 아래 패널과 같아야 해요.',
    'rust-total':
      '금액 세 개를 더하는 연습의 시작 프로그램이에요. 강의에 출력이 실려 있지 않아서 이 사례는 출력해야 할 값(250 + 1,000 + 5)만 확인해요.',
    'rust-total-checked':
      'checked_add를 쓴 연습 해답을 연습 문제와 별도로 확인한 사례예요. 출력이 그 아래 패널과 같아야 해요. 범위에 드는 합계와 넘칠 때의 None이에요.',
    'share-two-goals':
      '연습 “목표 세어 보기”의 함수예요. 강의에서는 목표 두 개가 열린 채로 남는다고 설명해요. 나눗셈에는 people이 0이 아니어야 하고, 합계는 u32 안에 들어가야 해요.',
    'share-with-nobody':
      '연습 “문제점 찾아내기”의 계약을, 나눌 사람이 없을 때 0을 돌려주는 본문에 붙인 사례예요. 강의에서는 계약이 바로 그것을 요구한다고 설명해요.',
    sift: '강좌의 최종 프로젝트 바탕이 되는 Rattle의 skills/rattle/SKILL.md 전체 크레이트예요. 증명 파일은 강의에 실린 그대로이며, 주석이 있던 자리에 SKILL.md가 붙여 넣으라고 안내한 가져오기 블록을 넣었어요.',
    'sift-below-append':
      '같은 크레이트에서 기본 전술 위에 “귀납법으로 보조정리 쓰기” 강의의 보조정리를 넣고, 그 보조정리를 집합에 추가하는 강의의 한 줄을 더한 사례예요.',
    'sift-count-small':
      '같은 크레이트에 연습 “크레이트 확장하기”의 세 번째 함수와 강의에서 설명한 반복문 불변식을 넣은 사례예요. 지금까지 센 개수에 남은 부분의 below 길이를 더하면 최종 답과 같고, 센 개수에 남은 항목 수를 더해도 리스트 길이를 넘지 않아요.',
    'sift-keeps-equal':
      '“증명과 일부러 깨뜨리기” 강의의 “이제 망가뜨려 보기” 첫 번째 변경이에요. x < limit을 x <= limit으로 바꿔요. 강의에서는 그러면 small에 열린 목표가 남는다고 설명해요.',
    'sift-one-goal-left':
      '최종 프로젝트 크레이트에서 `miss` 절의 답을 뺀 사례예요. “증명과 일부러 깨뜨리기” 강의에서는 기본 전술이 그 목표 하나만 빼고 다 풀어 준다고 설명해요.',
    'sift-skips-positions':
      '“이제 망가뜨려 보기”의 두 번째 변경이에요. i += 1을 i += 2로 바꿔요. 강의에서는 그러면 find에 불변식에 관한 열린 목표가 남는다고 설명해요.',
    'sift-without-miss':
      '“이제 망가뜨려 보기”의 세 번째 변경이에요. find에서 `miss` 절을 빼고 곧장 None을 돌려주게 했으며, 증명에서도 find에 관한 부분을 뺐어요. 강의에서는 이 코드가 통과한다고 설명해요.',
    'take-first': '연습 “맨 앞에서 꺼내기”의 계약을 Vec::remove로 첫 항목을 제거하는 본문에 붙인 사례예요.',
    'three-propositions':
      '연습 “AnTT로 옮겨 쓰기”의 답 세 개를 각각 해당 이름을 가진 함수의 requires 절로 넣은 사례예요. Rattle이 셋 다 문장으로 읽는다는 걸 보여 줘요.',
    'withdraw-below-zero':
      '“계약 속에서 Rattle 값이 보이는 모습” 강의의 뺄셈 계약을, 금액이 잔액보다 클 때 0을 돌려주는 본문에 붙인 사례예요. 강의에서는 그때 계약이 0을 약속한다고 설명해요.',
  },
};
