// 강좌 페이지의 한국어 텍스트입니다. 강의 본문은 ../lessons/ko/ 폴더에 각각 들어 있습니다.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle 배우기',
  description:
    '약속이 증명될 때까지 빌드가 통과하지 않는 프로그래밍 언어 Rattle의 무료 강좌예요. 초보자를 위한 연습 문제와 퀴즈가 함께 있어요.',
  language: '언어',

  bar: {
    skip: '강의 본문으로 건너뛰기',
    menu: '강의 목록',
    brand: 'Rattle 배우기',
    brandSpoken: 'Rattle 배우기: 개요',
    overview: '개요',
    lessons: (n) => plural('ko', n, { other: `${n}개 강의` }),
  },

  home: {
    compiler: {
      title: '코드를 확인한 방법',
      scope:
        '강좌의 자체 예제는 Rattle 컴파일러, Rust 컴파일러 또는 AnTT로 확인했어요. 일부는 의도적으로 실패하는 예제예요. 문서 발췌본은 텍스트로만 대조했어요.',
      report: '보고서 읽기',
      download: '컴파일러 다운로드',
      source: 'Anthropic의 원본 소스 그대로 Rattlify가 빌드했어요.',
    },
    title: '테스트는 입력 하나를 검사해요. 증명은 모든 입력을 다뤄요.',
    rattle:
      'Rattle은 Anthropic의 새 프로그래밍 언어예요. 코드가 지킬 약속을 적어 두면, 그 약속이 증명된 뒤에야 프로그램이 빌드돼요.',
    course: (lessons, exercises) =>
      `이 무료 강좌는 기초부터 시작해 직접 검증된 프로그램을 만드는 데까지 안내해요. 짧은 강의 ${lessons}개, 연습 문제 ${exercises}개이며 동영상은 없어요. 읽는 데 약 3시간 걸려요.`,
    bridge: (lessons) =>
      `다리에는 강의마다 하나씩 총 ${lessons}개의 널빤지가 있어요. 목표를 하나 닫을 때마다 다음 널빤지가 놓여요.`,

    square: {
      label: '체험하기: 테스트와 증명 비교',
      ask: '이 <code>max</code>는 올바를까요? 사각형 안의 점 하나하나가 0부터 255까지의 모든 숫자 쌍 65,536개 중 하나의 입력이에요.',
      pick: '검사할 코드 선택',
      runSome: '무작위 테스트 50번 실행',
      runAll: '모든 입력 검사하기',
      start: '무작위 테스트부터 시작해 보세요. 버그를 찾을 수 있을까요?',
      x: '0부터 255까지의 x',
      y: '0부터 255까지의 y',
      why: '작은 숫자 두 개는 쌍이 65,536개뿐이라 브라우저가 전부 시험할 수 있어요. 하지만 64비트 숫자 두 개는 어떤 컴퓨터도 다 시험할 수 없을 만큼 쌍이 많아요. 그래서 Rattle은 대신 증명을 사용해요.',
    },

    learn: {
      title: '배울 내용',
      points: [
        '계약을 소리 내어 읽고 빠진 약속을 찾아내기',
        '증명 없이 Rattle의 Rust 모드에서 안전한 코드 작성하기',
        'AnTT의 짧은 정의로 코드가 할 일 표현하기',
        '증명을 작성하고 지루한 부분은 컴퓨터에 맡기기',
        '반복문을 증명 가능하게 만드는 핵심 사실 찾기',
        '“검증된” 프로그램도 여전히 약속할 수 없는 한계 판단하기',
      ],
    },
    need: {
      title: '준비물',
      paragraphs: [
        '어떤 언어로든 코드를 조금 써 본 경험이 있으면 충분해요. Rust나 고급 수학은 몰라도 돼요. 여기 있는 내용은 읽기만 해도 전부 배울 수 있어요. Rattle을 직접 실행하려면 Linux 컴퓨터와 약간의 인내심이 필요하며, 자세한 내용은 <a href="#what-you-need">2장</a>에 있어요.',
        'Rattle은 연구용 프리뷰예요. 제작진은 유지보수되지 않으며 아직 실제 제품에 쓰지 말라고 밝혀 두었어요. 그래도 여기에 담긴 아이디어는 오래 남을 거예요.',
      ],
    },

    content: {
      title: '강좌 목차',
      allClosed: '모든 목표를 닫았어요. 여기서는 더 이상 증명할 것이 없어요.',
      size: (lessons, minutes) => `${plural('ko', lessons, { other: `강의 ${lessons}개` })}, ${minutes}분`,
      minutes: (n) => `${n}분`,
      again: '처음부터 다시 시작하고 모든 목표 열기',
    },

    about: {
      title: '이 강좌에 대해',
      text: '이 강좌는 2026년 12월 17일 기준 <a href="repo:">Anthropic 공개 저장소</a>를 바탕으로 한 비공식 강좌예요. 발췌본은 원본 파일과 대조했고, 생략된 줄은 말줄임표로 표시했어요. 강좌의 자체 예제는 그 소스로 빌드한 Rattle 컴파일러, Rust 컴파일러 또는 AnTT로 확인했어요. 각 표시가 어떤 검사를 거쳤는지 알려 줘요. <a href="#how-to-use">자세히 보기</a>',
      startPage: '시작 페이지로 가기',
    },
  },

  sections: {
    start: {
      title: '여기서 시작하기',
      about: 'Rattle이 무엇인지, 오늘 바로 읽을 수 있는 계약 하나, 그리고 “검증됨”이 실제로 뜻하는 범위를 살펴봐요.',
      lessons: {
        'what-is-rattle': 'Rattle이란 무엇인가',
        'first-contract': '첫 번째 계약 읽어 보기',
        'honest-limits': '“검증됨”이 뜻하지 않는 것',
        'how-to-use': '이 강좌를 활용하는 법',
      },
    },
    setup: {
      title: '컴퓨터 설정하기',
      about: '필요한 도구, 컴파일러 빌드 방법, 매일 쓰는 명령어를 알아봐요. 읽기만 할 거라면 건너뛰어도 돼요.',
      lessons: {
        'what-you-need': '필요한 것들',
        'build-compiler': '컴파일러 빌드하기',
        'first-run': '첫 검증 프로그램 실행하기',
        'new-project': '나만의 프로젝트 만들기',
        'daily-commands': '매일 쓰는 명령어',
      },
    },
    rust: {
      title: '보통 Rust로 시작하기',
      about: '필요한 Rust 기초, 쉬운 말로 풀어낸 소유권, 그리고 증명 없이 메모리 안전성을 주는 방언을 배워요.',
      lessons: {
        'rust-basics': '필요한 Rust 기초',
        ownership: '소유권과 빌림',
        'rust-dialect': '증명 없는 메모리 안전성',
        'bank-program': '프로그램 전체 읽어 보기',
        'rust-practice': '연습: 패닉 피하기',
      },
    },
    contracts: {
      title: '계약',
      about: '함수가 무엇을 필요로 하고 무엇을 돌려주는지, 패닉하거나 무한 루프에 빠질 수 있는지 적는 법을 배워요.',
      lessons: {
        ensures: '함수의 약속: ensures',
        requires: '함수의 요구: requires',
        'old-new-now': '이전과 이후: now, old, new',
        marks: '패닉과 무한 반복문',
        'more-clauses': '더 많은 절의 종류',
        'weak-contracts': '약한 계약',
      },
    },
    specs: {
      title: 'AnTT로 명세 쓰기',
      about: '계약에 꼭 필요한 작은 AnTT 문법: 함수, 리스트, 재귀, 그리고 논리 명제를 익혀요.',
      lessons: {
        'antt-basics': '처음부터 배우는 AnTT',
        'values-in-clauses': '계약 속에서 Rattle 값이 보이는 모습',
        'first-spec': '첫 번째 명세 파일 쓰기',
        'lists-recursion': '리스트에 관한 명세',
        propositions: '참인 사실 말하기',
      },
    },
    proofs: {
      title: '첫 번째 증명',
      about: '목표, 사실, 답이 어떻게 맞물리는지, 그리고 전술에 지루한 작업을 맡기는 법을 배워요.',
      lessons: {
        'goals-and-answers': '목표, 사실, 그리고 답',
        'default-tactic': '컴퓨터에 맡기기',
        'which-tactic': '언제 어떤 전술을 쓸까',
        holes: '컴파일러와 함께 일하기: 빈칸',
        'prove-macro': '사실을 한 번만 밝히기: prove!',
        'prove-min': '연습: min 검증하기',
      },
    },
    arithmetic: {
      title: '놀랄 일 없는 산술',
      about: '왜 모든 덧셈 기호가 질문을 던지는지, 그리고 깔끔하게 답하는 세 가지 방법을 알아봐요.',
      lessons: {
        'every-plus': '모든 덧셈은 질문이다',
        'three-answers': '답하는 세 가지 방법',
        'average-practice': '연습: 올바른 평균 구하기',
      },
    },
    loops: {
      title: '반복문',
      about: 'Rattle이 여러분의 아이디어를 필요로 하는 유일한 곳: 도는 동안 유지되는 사실과 끝나는 이유예요.',
      lessons: {
        'why-invariants': '반복문에 도움이 필요한 이유',
        'count-loop': 'for 반복문, 단계별로 보기',
        'while-measure': 'while 반복문과 측도',
        induction: '귀납법으로 보조정리 쓰기',
        'loop-practice': '연습: 불변식 찾기',
      },
    },
    ownership: {
      title: '깊이 보는 소유권',
      about: 'Rattle은 범위를 벗어나는 값에 Rust보다 엄격해요. 그 이유와 다루는 법을 살펴봐요.',
      lessons: {
        'linear-types': '선형, Drop, Copy',
        consuming: '값을 다 써 버리기',
        'mut-contracts': '변하는 값의 계약',
      },
    },
    types: {
      title: '약속을 지키는 타입',
      about: '타입에 규칙을 한 번만 달아 두면 모든 메서드가 그 규칙을 믿고 쓸 수 있어요.',
      lessons: {
        'invariants-models': '불변식과 모델',
        'ghost-traits': '명세가 있는 트레이트',
        'generics-closures': '제네릭과 클로저',
      },
    },
    advanced: {
      title: '고급 기능 둘러보기',
      about: '파일, 스레드, 비동기, 소수점 수, 원시 포인터예요. 지금은 눈에 익히기만 해도 충분해요.',
      lessons: {
        'io-contracts': '입출력에 관한 약속',
        'threads-locks': '스레드와 잠금',
        'async-cancel': '비동기와 취소',
        'floats-simd': '부동소수점과 빠른 벡터',
        'unsafe-code': '원시 포인터와 손으로 쓰는 증명',
      },
    },
    trouble: {
      title: '잘 안 풀릴 때',
      about: '오류 메시지 읽는 법과 닫히지 않는 목표를 차분히 푸는 순서를 익혀요.',
      lessons: {
        'read-errors': '오류 메시지 읽기',
        'open-goals': '열린 목표를 다루는 순서',
        'error-table': '자주 겪는 문제와 해결책',
      },
    },
    trust: {
      title: '“검증됨”의 진짜 의미',
      about: '여전히 믿어야 하는 부분과, 참인 증명이 어떻게 우리를 속일 수 있는지 알아봐요.',
      lessons: {
        'trusted-base': '여전히 믿어야 하는 것들',
        misleading: '오해를 부르는 계약',
        'axioms-and-ffi': '공리와 외부 코드',
      },
    },
    project: {
      title: '최종 프로젝트: sift',
      about: '아이디어부터 마지막 증명까지 검증된 크레이트 하나를 완성하고, 실제 대형 프로그램 두 개도 살펴봐요.',
      lessons: {
        'capstone-brief': '과제 설명과 계획',
        'capstone-code': '계약, 명세, 그리고 코드',
        'capstone-invariants': '불변식',
        'capstone-proof': '증명과 일부러 깨뜨리기',
        'case-studies': '실제 프로그램 두 가지',
      },
    },
    finish: {
      title: '마무리',
      about: '실력을 점검하고 요약표와 용어집을 나중에 참고할 수 있게 챙겨 두세요.',
      lessons: { 'final-quiz': '최종 퀴즈', 'cheat-sheet': '요약표', glossary: '용어집', 'next-steps': '다음에 할 일' },
    },
  },

  lesson: {
    section: (n, title) => `${n}장: ${title}`,
    goal: (goal) => `<b>목표:</b> ${goal}`,
    notTranslated: '이 강의는 아직 번역되지 않아 영어로 표시됩니다.',
    table: '표',
    hint: '힌트 보기',
    solution: '풀이 보기',
    quiz: '스스로 확인하기',
    finalQuiz: '문제',
    check: '정답 확인',
    answer: '정답',
    done: '이 목표를 닫힘으로 표시',
    cite: '출처 복사',
    credit: '긴 문단을 복사할 때 출처 포함',
    links: '이전 및 다음 강의',
    previous: '이전',
    next: '다음',
    backTo: '돌아가기',
    overview: '강좌 개요',
  },

  code: {
    terminal: '터미널',
    output: '출력',
    error: '오류 메시지',
    goal: '열린 목표',
    signs: '기호',
    fromRepository: '저장소 출처',
    notCompiled: { line: '강좌 예제, 컴파일 안 됨', more: '이 강좌를 위해 작성되었으며 컴파일하지 않았습니다.' },
    runsAsRust: {
      line: '이 강좌에서 Rust로 실행됨',
      more: 'Rattle 컴파일러가 아니라 일반 Rust로 컴파일하고 실행했습니다.',
    },
    rustRefuses: { line: 'Rust가 거부하는 코드' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Rattle 컴파일러로 확인됨',
      more: '이 강좌를 위해 작성했습니다. Rattle 컴파일러가 증명과 함께 빌드했습니다.',
    },
    checkedByRattleInContext: {
      line: 'Rattle 컴파일러로 확인됨(문맥 포함)',
      more: '이 강좌를 위해 작성했습니다. 생략된 부분을 보충한 작은 크레이트 안에서 Rattle 컴파일러가 증명과 함께 빌드했습니다.',
    },
    rattleRefuses: {
      line: 'Rattle이 거부하는 코드',
      more: '이 강좌를 위해 작성했습니다. 수업에서 설명하는 이유로 Rattle 컴파일러가 거부합니다.',
    },
    checkedByAntt: { line: 'AnTT로 확인됨', more: '이 강좌를 위해 작성했습니다. AnTT가 허용합니다.' },
    checkedByAnttInContext: {
      line: 'AnTT로 확인됨(문맥 포함)',
      more: '이 강좌를 위해 작성했습니다. 필요한 임포트와 함께 AnTT가 허용합니다.',
    },
    builtByBazel: {
      line: 'Bazel과 Rattle 컴파일러로 빌드됨',
      more: '이 강좌를 위해 작성했습니다. 이 파일이 속한 프로젝트를 Bazel이 Rattle 컴파일러로 빌드했습니다.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Rattle 배우기`,

    dark: '다크 모드',
    light: '라이트 모드',
    plain: '단순 디자인',
    canyon: '협곡 디자인',

    progress: (closed, all) => `${closed} / ${all}<span>개 목표 닫음</span>`,
    goalClosed: '목표 닫음:',
    closeGoal: '이 목표를 닫고 계속하기',
    closeLastGoal: '이 목표 닫기',
    reopenGoal: '이 목표 다시 열기',
    reopenAll: '모든 목표를 다시 열까요? 이 강좌의 진행 기록이 초기화됩니다.',

    start: '첫 번째 강의 시작하기',
    goOn: (lesson) => `이어서 하기: ${lesson}`,
    openCheatSheet: '요약표 열기',

    copy: '복사',
    copied: '복사됨',
    copyYourself: '텍스트를 선택해서 복사하세요',

    quiz: {
      choose: '먼저 답을 골라 주세요.',
      right: '정답이에요.',
      wrong: '아쉽네요. 다른 답을 골라 보세요.',
      soFar: (right, left) => `첫 시도에 ${right}개 맞혔어요. 남은 문제: ${left}개.`,
      good: (right, all) => `${all}개 중 ${right}개를 첫 시도에 맞혔어요. 정말 잘 이해했네요.`,
      again: (right, all) => `${all}개 중 ${right}개를 첫 시도에 맞혔어요. 틀린 문제의 강의를 다시 보고 도전해 보세요.`,
    },
    sign: { ask: '?', yes: '예', no: '아니요' },

    square: {
      picture: (status) => `max의 모든 입력 지도. ${status}`,
      untried: '아직 시험한 입력이 없어요.',
      newCode: '새 코드예요. 아직 시험한 입력이 없어요.',
      checking: '검사 중…',
      somePassed: (tried, percent) =>
        `입력 ${tried.toLocaleString('ko')}개를 시험했고 모두 통과했어요. 전체의 ${percent}%예요. 이 코드가 맞을까요?`,
      someFailed: (wrong, tried, x, y, result) =>
        `시험한 ${tried.toLocaleString('ko')}개 중 ${wrong.toLocaleString('ko')}개가 틀렸어요. 예를 들어 max(${x}, ${y})가 ${result}을 돌려줬어요.`,
      allPassed: '65,536개 모든 입력에서 약속이 성립해요.',
      oneFailed: (x, y, result) => `65,536개 중 1개 입력에서 약속이 깨져요: max(${x}, ${y})가 ${result}을 돌려줬어요.`,
      manyFailed: (wrong, x, y, result) =>
        `${wrong.toLocaleString('ko')}개 입력에서 약속이 깨져요. 예를 들어 max(${x}, ${y})가 ${result}을 돌려줬어요.`,
    },
  },
};
