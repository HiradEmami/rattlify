// “다섯 언어, 하나의 다리” 페이지의 한국어 텍스트입니다.
// 언어 이름, 코드, 출력(undefined, IndexError, panicked, 1234)은 그대로 둡니다.
import { plural } from '../../shared/plural.mjs';

export default {
  title: '다섯 언어, 하나의 다리',
  description: '널빤지가 하나 빠진 다리 위로 다섯 프로그래밍 언어를 보내고 각각 어떻게 반응하는지 지켜보세요.',
  language: '언어',
  chooseLanguage: '언어 선택',

  bridge: {
    title: '다섯 프로그래밍 언어가 다리에 올라가요',
    intro:
      '다리는 다섯 항목이 담긴 리스트로, 널빤지마다 하나씩 놓여 있어요. 널빤지를 누르거나 밀어 보며 지켜보세요. 6번 널빤지는 없어요.',
    shortIntro: '다리는 다섯 항목짜리 리스트예요. 6번 널빤지는 없어요.',
    rattle: '새로 온 언어는 Rattle이에요. 여기서는 코드가 약속을 지킨다는 걸 증명해야만 프로그램이 만들어져요.',
    sendEveryone: '모두 보낼 널빤지',
    hint: '널빤지를 따라 밀거나 그림을 좌우로 넘겨 보세요.',
    realLife:
      '실제로 벌어지는 일이에요. 2014년 <a href="heartbleed">Heartbleed</a>라는 버그가 여기서 C가 하는 일을 그대로 했어요. 데이터 끝을 넘어 읽어 버려 공격자들이 흔적 없이 웹 서버에서 비밀번호와 비밀 키를 빼낼 수 있었죠.',

    plank: (n) => `${n}번 널빤지`,
    missingPlank: '6번 널빤지, 없음',

    found: (n) => `${n}번 널빤지가 있어요. 아무 문제 없어요.`,
    foundWithProof: (n) => `${n}번 널빤지가 있음을 증명한 뒤 건넜어요. 답은 같고 출발만 조금 늦어요.`,

    missing: {
      ts: '허공 위로 성큼 걸어가요. 오류도 없어요. 그저 “여기 없음”이라고 말하고, 그 값을 쓰는 다음 코드가 조용히 망가져요.',
      py: '떨어지지만 그물이 받아 줘요. 프로그램이 실행되는 도중에 알게 돼요.',
      rs: '급브레이크를 밟고 딱 멈춰요. 프로그램이 실행되는 도중에 알게 돼요.',
      c: '몽유병처럼 옆집에 들어가 있는 걸 집어 와요. 오류도 없어요.',
      ra: '문이 물어요. “6번 널빤지가 있나요? 증명하세요.” 아무도 못 하니 프로그램이 아예 안 만들어져요.',
    },
    wontBuild: '빌드 안 됨',

    prove: '증명해',
    proved: '증명됨',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `${n}번 널빤지: 다섯 언어 모두 ${value}을(를) 가져옵니다.`,
    allMissing: '6번 널빤지: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, 빌드 안 됨.',

    soundOn: '소리 켜기',
    soundOff: '소리 끄기',
  },

  counter: {
    title: '통행료 카운터의 숫자가 바닥났어요',
    small:
      '작은 카운터는 255가 끝이에요. 여기서 C, Rust, Rattle이 이 카운터를 쓰는데 이미 꽉 찼어요. Python과 TypeScript는 기본으로 훨씬 크게 세요. 이제 한 명이 더 와요.',
    big: '이번엔 모두가 9,007,199,254,740,992로 맞춰진 큰 카운터를 써요. 이 숫자부터는 TypeScript의 일반 숫자가 더 이상 1씩 올라가지 못해요.',

    add: '한 명 더 들여보내기',
    again: '다시 보기',
    tryBig: '아주 큰 수 시험',
    trySmall: '255로 돌아가기',

    waiting: '문 앞에서 기다리는 중.',
    prove: '증명하기',
    testVersion: '테스트',
    finishedVersion: '배포판',

    withSmall: {
      ts: { result: '계속 셈', why: '일반 숫자가 255를 훨씬 넘겨도 거뜬해요.' },
      py: { result: '계속 셈', why: '정수의 자리가 절대 모자라지 않아요.' },
      rs: { result: '버전 따라 다름', why: '테스트 버전은 오류로 멈추고, 배포판은 0으로 돌아가요.' },
      c: { result: '0으로 돌아감', why: '카운터가 한 바퀴 돌아가도 아무도 알려 주지 않아요.' },
      ra: { result: '빌드 안 됨', why: '하나 더 넣을 자리가 없으니 프로그램이 아예 안 만들어져요.' },
    },
    withBig: {
      ts: { result: '움직이지 않음', why: '이 수와 다음 수가 똑같이 보여요. 오류도 없어요.' },
      py: { result: '정확함', why: '필요한 만큼 숫자가 커져요.' },
      rs: { result: '정확함', why: '더 큰 카운터를 쓰면요.' },
      c: { result: '정확함', why: '더 큰 카운터를 쓰면요.' },
      ra: { result: '정확함', why: '더 큰 카운터를 쓰고, 합이 넘치지 않음을 증명한 뒤에야.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: '아무것도 안 멈췄는데 답이 틀렸어요',
    wrong:
      '할 일은 더 큰 수에 왕관을 씌우는 거예요. x는 3이고 y는 7인데, 코드가 “x가 y보다 작으면 x를 답하라”고 돼 있어요. 앗, 두 답이 바뀌었네요! 왕관을 다른 선인장으로 끌어다 고쳐 보세요.',
    right:
      '할 일은 더 큰 수에 왕관을 씌우는 거예요. x는 3이고 y는 7이고, 이제 코드는 “x가 y보다 작으면 y를 답하라”고 해요. 왕관이 7 위에 얹혔어요. 다시 끌어다 놓으면 실수를 또 볼 수 있어요.',
    withMistake: '실수 있는 코드',
    corrected: '고친 코드',
    drawing: '3이 적힌 작은 선인장, 7이 적힌 큰 선인장, 그리고 금색 왕관.',

    no: '불가',
    sign: (name, answer) => `${name}의 팻말: ${answer}`,
    wrongVerdict:
      '심사위원 넷이 작은 선인장에게 왕관을 씌워요. 프로그램은 문제없이 돌았고 경고도 없었어요. Rattle만 거부해요. “답은 더 큰 수다”라는 약속을 코드가 어겼거든요.',
    rightVerdict:
      '두 답을 제자리로 돌리면 다섯 모두 7에 동의해요. Rattle이 약속과 코드를 다시 대조하고, 이번엔 프로그램이 만들어져요.',
  },

  stars: {
    title: '이 65,536개 별 중 하나가 버그예요',
    intro:
      '별 하나하나가 그 작은 코드에 넣을 수 있는 숫자 쌍이에요(0과 0부터 255와 255까지). 이번엔 딱 한 쌍만 빼고 전부 맞아요. 테스트는 별 하나를 검사해요. 밤하늘을 문질러 별을 테스트하며 버그를 찾아보세요.',
    oneTest: '테스트 1회',
    hundredTests: '테스트 100회',
    prove: '증명하기',
    again: '새 버그 숨기기',
    drawing: '65,536개의 별이 뜬 밤하늘. 각 별은 가능한 입력 쌍 하나를 뜻합니다.',

    noTests: '아직 실행한 테스트가 없어요.',
    newBug: '새 버그가 숨었어요. 아직 테스트를 안 했어요.',
    share: (part, digits) =>
      part.toLocaleString('ko', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `${x}와 ${y} 중 큰 수는? ${answer}이라고 했어요. 정답. 65,536개 중 ${tests.toLocaleString('ko')}개(${share})를 확인했어요.`,
    hundredTested: (tests, share) =>
      `무작위 테스트 100회, 모두 정답. 65,536개 중 ${tests.toLocaleString('ko')}개(${share})를 확인했어요. 버그는 아직 숨어 있어요.`,
    rubbed: (tests, share) =>
      plural('ko', tests, {
        other: `테스트 ${tests.toLocaleString('ko')}회, 모두 정답. 밤하늘의 ${share}예요. 버그는 아직 숨어 있어요.`,
      }),
    found: (tests) => plural('ko', tests, { other: `운 좋게 ${tests.toLocaleString('ko')}번 만에 찾았어요!` }),
    unlikely: '확률이 정말 낮았는데 해냈네요.',
    bug: (x, y, wrong) => `${x}와 ${y} 중 큰 수는?<br>${wrong}이라고 했어요. 오답!`,
    proving: '증명 중: 모든 별을 한꺼번에.',
    proofFails:
      '증명이 실패하므로 프로그램이 아예 안 만들어져요. 컴퓨터가 65,536개쯤은 눈 깜짝할 새 다 시험할 수도 있지만, 숫자가 커지면 도저히 다 못 시험해요. 증명은 전부를 다뤄요. 대신 누군가 약속과 증명을 써야 하죠.',
  },

  when: {
    title: '언제 알게 될까요?',
    intro:
      '같은 세 가지 실수를 누가 알려 주는 시점별로 정리했어요. 잘못된 숫자는 여러분이 널빤지를 고르듯 실행 중에야 들어와요.',
    mistake: '실수',
    before: '실행 전',
    during: '실행 중',
    never: '아무도 안 알림',
    spokenBefore: '실행 전:',
    spokenDuring: '실행 중:',
    spokenNever: '아무도 안 알림:',
    plank: { title: '빠진 널빤지', text: '다섯 칸짜리 리스트에서 6번 항목을 달라고 하기.' },
    counter: {
      title: '꽉 찬 카운터',
      text: '255에 1 더하기. Python과 TypeScript는 그냥 256으로 세므로 오류가 아니에요.',
    },
    crown: {
      title: '잘못 씌운 왕관',
      text: '오류 없이 돌지만 더 작은 수를 고르는 코드. Rattle은 약속을 적어 뒀기 때문에 잡았어요. 다른 언어도 테스트가 있었다면 잡았겠지만 여기엔 없었어요.',
    },
    testVersion: '테스트 버전',
    finishedVersion: '배포판',
    noOne: '없음',
    others:
      '보통 빠져나가는 세 가지 실수를 골랐어요. TypeScript와 Rust도 문자열과 숫자를 섞는 등 많은 실수를 실행 전에 잡아요. 잘못된 숫자를 코드에 직접 적으면 Rust도 빌드를 거부해요.',
    honest:
      '다섯 언어 모두 직접 실행해 봤어요. Rattle은 Anthropic의 소스에서 컴파일러를 빌드한 뒤 세 가지 실수를 넣어 봤고, 컴파일러는 모두 거부했어요. Rattle은 Anthropic이 만들었어요.',
  },

  price: {
    title: '그럼 왜 모두가 Rattle을 쓰지 않나요?',
    intro:
      '증명은 품이 들고, Rattle은 아직 실험 단계이기 때문이에요. 제작진도 알려진 허점이 있고 유지보수되지 않으니 실제 제품에는 쓰지 말라고 해요. 아래는 더 큰 수를 고르는 코드예요. Rattle 버전은 공식 가이드 예제를 네 부분으로 나눈 거예요.',
    hours: '4–6시간',
    hoursText:
      '소스로 Rattle을 빌드하는 데 걸려요. <a href="compiler">x86-64 Linux용 Rattlify 다운로드</a>로 이 단계를 건너뛸 수 있어요.',
    computersText:
      '프로그램이 돌아가는 컴퓨터 종류: Linux 64비트 PC뿐이에요. Windows, Mac, 휴대폰은 안 돼요. 다른 넷은 거의 어디서나 돌아요.',
    packagesText: '프로그래머가 패키지라고 부르는 공개 부품 모음이에요. 다른 넷은 거대한 생태계가 있어요.',
    lines: (name, n) => plural('ko', n, { other: `${name}, ${n}줄` }),
    parts: { code: '코드', promise: '코드의 약속', meaning: '“larger”의 뜻', proof: '약속을 지킨다는 증명' },
  },

  pick: {
    title: '누구를 다리 건너 보낼까요?',
    intro:
      '프로그램이 만들어지기 전에 세 실수를 모두 막는 건 여기서 Rattle뿐이에요. 그 대가로 약속과 증명을 써야 하고, Rattle은 아직 실험일 뿐이에요.',
    cards: {
      ts: '웹사이트와 웹 앱. 모든 브라우저가 실행하는 JavaScript로 바뀌며, 코드를 치는 동안 타입 실수를 잡아 줘요.',
      py: '스크립트, 데이터, AI. 아이디어를 작동하는 코드로 옮기는 가장 빠른 길이에요.',
      rs: '빠르면서도 안전해야 하고, 오늘 바로 사람들이 쓸 소프트웨어에 딱 맞아요.',
      c: '초소형 기기, 운영체제, 그리고 이미 쌓여 있는 방대한 기존 코드에 쓰여요.',
      ra: '학습과 실험용. AI가 쓴 코드를 증명으로 검증할 수 있어요. 실제 제품에는 쓰지 마세요.',
    },
  },

  footer: {
    start: '시작 페이지로 가기',
    title: '확인 방법',
    notes: [
      '2026년 12월 18일 Python 3.12, Node 24(TypeScript), Rust 1.100, clang 19(C)로 실수를 직접 실행해 확인했어요. 잘못된 숫자는 실행 중 외부에서 입력했고, 이 페이지의 결과는 실제 출력값이에요. C에서 범위 밖을 읽으면 무슨 일이든 일어날 수 있는데, 여기서는 이웃 메모리의 숫자가 나왔고 다른 날에는 충돌할 수도 있어요.',
      '2026년 12월 29일 Anthropic의 소스에서 직접 빌드한 컴파일러로 Rattle을 직접 실행해 확인했어요. 세 가지 실수를 각각 작은 Rattle 프로그램으로 작성했고, 컴파일러는 세 개 모두 거부했으며 실수를 바로잡자 모두 빌드했어요. <a href="checked">보고서</a>에 컴파일러가 출력한 원문이 담겨 있어요. 이 페이지에서 Rattle에 대해 설명하는 나머지 내용은 <a href="guide">공식 가이드</a>, <a href="reference">레퍼런스</a>, <a href="trust">신뢰 대상 목록</a>을 참고했어요.',
      '여기는 모두 각 언어의 기본 설정을 썼어요. 더 엄격한 옵션도 있어요. TypeScript는 실행 전에 빠진 리스트 항목을 경고할 수 있고 새 프로젝트 기본 설정에 이제 켜져요. C 빌드 도구에도 검사 모드가 있어요. Rust의 테스트 버전(debug)은 카운터가 넘치면 멈추고, 배포판(release)도 그렇게 설정할 수 있어요.',
      'Rattle에도 Rust에 가까운 느슨한 모드가 있어요. 그 모드에서는 빠진 항목이나 카운터 넘침이 실행 중에만 프로그램을 멈춰요.',
      'Rust에는 Verus·Kani, C에는 Frama-C 같은 별도 증명 도구가 있어요.',
      '증명은 적어 둔 약속만 보장해요. 약속 자체가 틀리면 증명된 프로그램도 틀려요.',
      '이 페이지는 비공식이에요. Rattle을 만든 회사 Anthropic이 제작하거나 검수한 것이 아니에요.',
    ],
  },
};
