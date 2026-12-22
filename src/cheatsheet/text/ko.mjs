// Rattle 요약표의 한국어 텍스트입니다. `code`, 파일 이름, Rattle, AnTT, ≡ 같은 기호는 그대로 둡니다.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle 요약표',
  description:
    'Rattle 언어를 한곳에: 약속, 표시, 논리, 전술, 반복문, 명령어, 자주 겪는 오류, 복사할 기호까지. 인쇄용으로도 좋아요.',
  languages: '언어',

  top: {
    heading: 'Rattle 요약표',
    intro: '자꾸 다시 찾아보게 되는 내용을 한곳에 모았어요. 작업할 때 열어 두거나 출력해서 곁에 두세요.',
    startPage: '시작 페이지',
    download: 'PDF 다운로드',
    posters: '포스터와 마우스 패드',
  },

  bar: {
    find: '찾기',
    parts: '목록',
    example: '예: 반복문',
    showEverything: '모두 보기',
    closest: '이 단어를 모두 포함하는 항목은 없어요. 가장 가까운 결과예요:',
  },

  groups: { 'write-it': '쓰기', 'say-it': '적기', 'prove-it': '증명하기', 'build-it': '빌드하기' },

  lesson: '강의',
  lessonAbout: (part) => `강의: ${part}`,
  copy: '복사',

  parts: {
    'one-function-three-files': {
      title: '함수 하나, 파일 셋',
      search: '예제 예시 헬로 월드 hello world 처음 간단한 입문 기초 시작 함께 명세 증명 max 최대값',
      notes: {
        threeFiles:
          '코드, 약속, 그리고 증명이에요. 이 한 줄이면 전술이 모든 목표를 자동으로 시도해요. 닫히지 않은 목표만 직접 증명하면 돼요. 공식 `max` 예제는 이 줄 없이 직접 증명해요.',
      },
    },

    promises: {
      title: '약속',
      search: '계약 약속 절 명세 보장 사전조건 사후조건 조건 검사',
      rows: {
        requires: { says: '함수를 호출하는 쪽이 P를 증명해요.', search: '사전조건 전제 입력 인자 조건' },
        ensures: { says: '함수가 반환할 때 Q가 참이에요.', search: '사후조건 반환 출력 결과' },
        ensuresWithName: { says: '같지만 고유한 이름을 붙여요.' },
        panicsOnlyIf: { says: 'P가 참일 때만 패닉할 수 있어요.', search: '패닉 panic 크래시 충돌' },
        totalIf: { says: 'P가 참이면 반드시 끝나요.', search: '종료 정지 끝남' },
        ghost: { says: '계약에서만 보이는 값이에요. 호출자가 골라요.', search: '변수 매개변수 고스트' },
        prove: { says: '함수 본문 안에서 P를 증명하고 아래에서 활용해요.', search: '단언 assert 사실 단계' },
      },
      notes: {
        order:
          '`prove!`를 뺀 나머지는 함수 시그니처와 본문 사이에 어떤 순서로든 써요. `requires`와 `ensures`는 여러 개 쓸 수 있어요. 절이 여러 줄이면 `{` 아랫줄부터 시작해요.',
      },
    },

    'marks-above-a-function': {
      title: '함수 위의 표시',
      search: '표시 속성 애트리뷰트 주석 태그',
      rows: {
        noMark: {
          code: '// 없음',
          says: '패닉하거나 무한히 돌 수 있지만 메모리는 안전해요. 크레이트에 `#![dialect(Rust)]`가 없으면 출력할 수 없어요.',
        },
        neverPanics: { says: '패닉하지 않아요.', search: '패닉 panic 안전' },
        total: { says: '패닉하지 않고 반드시 끝나요.', search: '종료 정지 무한' },
        unconfined: {
          says: '`println!`으로 출력하고 파일을 읽고 종료할 수 있어요.',
          search: '출력 프린트 입력 입출력 io 파일',
        },
        totalFile: { says: '메인 파일 맨 위: 모든 함수가 total이에요.' },
        partial: { says: '`#![total]` 아래에서도 이 함수는 total이 아니어도 돼요.' },
        deriveDrop: {
          says: '타입에 붙이면 값을 버릴 수 있어요. 없으면 모든 값을 끝까지 써야 해요.',
          search: '소멸 해제 메모리 삭제 미사용',
        },
      },
    },

    'names-in-a-contract': {
      title: '계약 속의 이름',
      search: '이름 변수 값',
      rows: {
        result: {
          says: '함수가 돌려주는 값이에요. 쌍의 요소는 `result.0`, `result.1`이에요.',
          search: '반환 리턴 결과 출력',
        },
        value: { says: '`&`가 아니라면 값 그 자체예요.' },
        now: { says: '`&`가 가리키는 값이에요.', search: '참조 포인터 빌림 역참조' },
        old: { says: '호출 시점에 `&mut`가 가리키던 값이에요.', search: '이전 과거 처음 가변 참조 빌림' },
        new: { says: '빌림이 끝날 때 그 자리에 있는 값이에요.', search: '이후 변경 가변 참조 빌림' },
        length: {
          says: '리스트의 길이예요. `xs.len()`은 쓰지 않아요. `&`라면 `length xs.now`로 써요.',
          search: '길이 len 크기 개수 원소 요소 배열 벡터 슬라이스',
        },
        specs: { says: '`specs/Lib.antt`에 직접 만든 `f`예요.' },
        types: { says: '코드에 있는 상수 `LIMIT`이에요.', search: '상수 const' },
        quoted: {
          says: 'data, open, record처럼 AnTT 예약어와 이름이 같은 매개변수예요.',
          search: '예약어 키워드 따옴표',
        },
      },
    },

    'what-a-contract-sees': {
      title: '계약이 보는 타입',
      search: '타입 자료형 숫자 정수 종류 변환',
      rows: {
        unsigned: {
          says: 'ℕ, 0 이상의 자연수예요. 주의: `3 - 5`는 0이에요.',
          search: '정수 부호없는 자연수 빼기 음수',
        },
        signed: { says: 'ℤ, 전용 기호를 써요: `x <ℤ pos 100`, `x +ℤ pos 1`.', search: '정수 부호있는 int 음수 빼기' },
        bool: { says: '값으로서의 Bool이에요. `result ≡ true`처럼 써요.', search: '불리언 참 거짓' },
        list: { says: '리스트예요. `&`에는 `.now`를 붙여요.', search: '배열 벡터 슬라이스 리스트 원소 요소' },
        string: { says: '바이트 리스트예요. `&`에는 `.now`를 붙여요.', search: '문자열 텍스트 문자' },
        pair: { says: '`.0`과 `.1`을 가진 쌍이에요.', search: '튜플 쌍' },
        box: { says: '그냥 T예요.', search: '포인터 힙' },
      },
    },

    'saying-it-in-logic': {
      title: '논리로 말하기',
      search: '논리 수식 명제 수학',
      rows: {
        equal: { says: '서로 같아요.', search: '같음 동일 등호' },
        notEqual: { says: '서로 달라요.', search: '다름 부등호' },
        less: {
          says: '미만. 이하. “이상”은 방향을 뒤집어 `b ≤ a`로 써요.',
          search: '작다 크다 이하 이상 비교 사이 숫자',
        },
        and: { says: 'A 그리고 B.', search: '그리고 둘다 논리곱' },
        or: { says: 'A 또는 B.', search: '또는 논리합' },
        implies: { says: 'A이면 B예요.', search: '이면 함의 조건' },
        not: { says: 'A는 거짓이에요.', search: '아님 부정' },
        forAll: { says: '모든 숫자 i에 대해 P가 참이에요.', search: '모든 전체 각각 원소 요소 한정사 forall' },
        exists: { says: 'P가 참이 되는 숫자 i가 존재해요.', search: '존재 어떤 원소 요소 한정사 exists' },
        trueAndFalse: { says: '항상 참. 항상 거짓.' },
      },
    },

    'antt-the-language-of-specs': {
      title: '명세의 언어, AnTT',
      search: '명세 문법 언어',
      rows: {
        call: { says: '쉼표 없이 x와 y로 f를 호출해요.', search: '호출 적용 인자 함수' },
        brackets: { says: '긴 입력은 괄호로 감싸요.' },
        spaces: { says: '띄어쓰기가 중요해요. `a+b`는 이름 하나예요.' },
        lambda: { says: '이름 없는 작은 함수예요.', search: '람다 익명 클로저' },
        cond: { says: '조건이 참이면 a, 아니면 b예요.', search: '조건문 if else' },
        compare: { says: '미만, 이하, 같음을 Bool 값으로 반환해요.', search: '비교 작음 숫자' },
        cons: { says: 'x로 시작하는 리스트예요.', search: '머리 처음 꼬리 cons' },
        append: {
          says: '두 리스트를 이어 붙여요. `[ x ]` 안의 공백에 주의하세요.',
          search: '이어붙이기 연결 추가 push 끝 append',
        },
        elim: { says: '`match`처럼 경우를 나눠 봐요.', search: '경우 패턴 if' },
        abbrev: { says: '계약이 쓰고 증명도 안을 들여다볼 수 있는 정의를 시작해요.', search: '정의 함수' },
        importInSpecs: { says: '가져오기예요. `.antt` 파일에서는 ℕ도 가져와야 해요.', search: '가져오기 import' },
        importInCode: { says: '`.rt` 파일의 가져오기예요.', search: '가져오기 import' },
        importNumbers: { says: '숫자와 기호예요. `◌`는 입력이 들어갈 자리예요.', search: '가져오기 더하기' },
        importLength: { says: '`std.List`에서 가져오지 마세요. 계약에 맞지 않아요.', search: '가져오기 길이 크기' },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle이 증명을 요구하는 곳',
      searchFirst: '증명 증명하기',
      search: '오버플로 overflow 패닉 크래시 정수 숫자 자동 의무 목표',
      rows: {
        arithmetic: {
          says: '결과가 타입 범위에 들어가 오버플로가 없어야 해요. `-a`도 같아요.',
          search: '오버플로 언더플로 너무 큼 덧셈 뺄셈 곱셈 산술 합',
        },
        division: {
          says: 'b가 0이 아니고, `a / b`의 결과가 타입에 들어가야 해요.',
          search: '나눗셈 나누기 나머지 모듈로 0',
        },
        shift: { says: 'n은 0 이상이고 a의 비트 수보다 작아야 해요.', search: '시프트 비트' },
        index: { says: 'i가 리스트 범위 안에 있어야 해요.', search: '인덱스 색인 범위 초과 배열 슬라이스 원소' },
        range: {
          says: '구간 전체가 범위 안에 있어야 해요. 문자열에서는 글자를 반으로 자르지 않아요.',
          search: '구간 슬라이스 부분문자열 범위 초과',
        },
        cast: { says: 'n이 새 타입에 들어가야 해요.', search: '캐스트 형변환 변환' },
        floats: {
          says: '`f64`나 `f32`에서 결과가 NaN(“숫자 아님”)이 아니어야 해요.',
          search: '부동소수점 실수 소수 float',
        },
      },
      notes: {
        mayNotFit:
          '범위를 넘을 수도 있다면? `requires`로 호출자에게 요구하거나, `a.checked_add(b)`로 검사하거나, `a.wrapping_add(b)`로 0부터 다시 돌거나, 더 큰 타입을 쓰세요. `#![dialect(Rust)]`에서는 증명이 없어 범위 초과나 잘못된 인덱스가 프로그램을 멈춰요.',
      },
    },

    tactics: {
      title: '전술',
      searchFirst: '증명 증명하기',
      search: '전술 풀기 해결기 자동 목표 보조정리 lemma',
      rows: {
        refl: { says: '양쪽을 계산하면 똑같아요.', search: '반사성' },
        omega: { says: '덧셈, 뺄셈, 비교예요. 먼저 시도해 보세요.', search: '증명 산술 선형 숫자 부등식' },
        grind: { says: '등식과 경우 나누기가 섞인 산술이에요. 그다음에 시도하세요.' },
        grindQf: {
          says: '분기가 있는 코드예요. `grind`보다 빠르지만 보조정리에 인자를 넘겨야 해요: `grind_qf (lemma x)`.',
        },
        rewrite: { says: '등식의 한쪽을 다른 쪽으로 바꿔요.', search: '다시쓰기 치환 대체' },
        simp: { says: '더 이상 바뀌지 않을 때까지 a와 b로 거듭 치환해요.', search: '단순화 간소화' },
        omegaWithFacts: { says: '같은 `omega`에 a와 b를 추가 사실로 줘요.' },
        hole: { says: '빈칸이에요. 빌드하면 그 자리에 무엇이 빠졌는지 출력돼요.', search: '빈칸 구멍 hole 막힘' },
      },
    },

    'a-loop-and-its-invariant': {
      title: '반복문과 불변식',
      search: '반복문 루프 loop loops 불변식 for while 반복 이터레이터 증명 측도 종료 끝남 카운터 세기',
      captions: { specs: 'specs/Lib.antt, 가져오기 아래', measure: '반드시 끝나야 하는 while 반복문' },
      notes: {
        inWords:
          '말로 풀면: 지금까지 센 개수에 남은 리스트의 개수를 더하면 전체 개수이고, `count`는 절대 리스트 길이를 넘지 않아요.',
        names:
          '`spikes` 자리에 자기 크레이트 이름을 넣으세요. `for` 반복문은 변수 이름을 따르므로 `x`면 `loop-x`, 남은 리스트는 `x-iterator`예요.',
        measure:
          '반복문 불변식 뒤의 같은 `record { … }` 안에 넣어요. 점점 작아지는 숫자예요. 반복문 이름은 조건식의 첫 변수를 따르고, 이 줄에서 `&`는 `now.items.now`가 아니라 그냥 `now.items`예요.',
      },
    },

    'a-type-with-a-rule': {
      title: '규칙이 있는 타입',
      search: '구조체 struct 클래스 객체 열거형 enum 데이터 필드 불변식 모델 타입',
      notes: {
        rule: '`Even`을 만들거나 바꾸는 쪽이 규칙을 증명해요. 나머지는 모두 그 규칙을 믿고 써요. 모델은 계약에 그냥 숫자로만 보인다는 뜻이에요.',
      },
    },

    'files-of-a-project': {
      title: '프로젝트 파일 구조',
      searchFirst: '어디 두다 넣다',
      search: '파일 폴더 프로젝트 설치 설정 시작 만들기 생성 구성 다운로드 버전 의존성 라이브러리 크레이트 bazel 구조',
      rows: {
        main: { says: '프로그램과 계약이에요. 라이브러리는 `src/lib.rt`를 써요.' },
        specs: { says: '계약에서 쓰는 정의들이에요.' },
        proofs: { says: '증명 파일이에요.' },
        invariants: { says: '각 반복문에서 참으로 유지되는 내용이에요.' },
        build: { says: '크레이트 이름과 의존성이에요. 라이브러리는 `rattle_library`를 써요.' },
        module: { says: 'Rattle 경로예요. 프로젝트 최상위 폴더에 하나만 둬요.' },
        bazelVersion: { says: '맞는 Bazel 버전이에요. Rattle 폴더에서 복사하세요.' },
      },
    },

    commands: {
      title: '명령어',
      search: '명령 실행 빌드 컴파일 컴파일러 테스트 검사 터미널 셸 cargo 검증 bazel',
      rows: {
        dev: { says: '작업하는 동안 써요. 아직 열린 목표를 보여 줘요.' },
        devOnly: { says: '이름이 PREFIX로 시작하는 함수만 검사해요.' },
        devTests: { says: '`#[test]` 함수를 빠르게 훑어봐요. 정식 검사는 아니에요.' },
        build: { says: '정식 검사예요. `.dev` 명령은 인정되지 않아요.' },
        run: { says: '정식 검사를 통과한 뒤 프로그램을 실행해요.' },
        test: { says: '`#[test]` 함수를 실행해요. TEST는 BUILD.bazel의 `rattle_test` 이름이에요.' },
        unproved: { says: '모든 증명을 건너뛰므로 어떤 보장도 없어요. Rattle README에 있는 추가 옵션이 필요해요.' },
      },
    },

    'when-it-doesnt-work': {
      title: '잘 안 될 때',
      search: '오류 에러 메시지 실패 고치기 문제 고장 틀림 도움 막힘 디버깅 버그 경고 빌드',
      rows: {
        staysOpen: { says: '쉬워 보이는데 목표가 안 닫힌다면: 증명이 안을 볼 수 있게 `abbrev pub f`로 쓰세요.' },
        notAField: { says: '반복문 이름이 달라요. 출력된 목표에 이름이 나와요.' },
        mixedNumbers: { says: '부호 있는 수와 없는 수가 섞였어요. `<ℤ`, `+ℤ`, `pos 5`를 쓰세요.' },
        boolAsType: { says: '그냥 `b`가 아니라 `b ≡ true`로 쓰세요.' },
        lost: { says: '타입에 `#[derive(Drop)]`을 붙이거나 `T: Drop`을 추가하세요.' },
        unconfined: { says: '출력을 하고 있어요. 표시를 붙이고 약속은 다른 함수에 두세요.' },
        omegaFails: { says: '사실이 빠졌거나 단순 산술을 넘었어요. 출력된 값을 읽어 보거나 `grind`를 시도하세요.' },
      },
      notes: {
        nameNotFound:
          '이름을 못 찾겠다고 하나요? 대부분 가져오기가 빠졌어요. push 뒤에 리스트 목표가 안 닫히면 `default_tactic` 줄 대신 아래 줄을 쓰세요:',
      },
    },

    'before-you-call-it-done': {
      title: '끝내기 전 점검표',
      search: '체크리스트 점검 완료 준비 리뷰 약함 좋음 품질 완성',
      checklist: [
        '모든 결과 유형에 약속이 있어요.',
        '바뀌는 모든 것과 그대로 남는 것까지 적혀 있어요.',
        '불가능한 `requires`가 없어요.',
        '끝나야 하는 함수에 `#[total]`이 붙어 있어요.',
        '코드를 일부러 망가뜨리면 빌드가 실패해요.',
        '`bazel build`가 종료 코드 0으로 끝나요.',
      ],
    },

    'signs-to-copy': {
      title: '복사할 기호',
      search: '기호 심볼 문자 유니코드 입력 키보드 특수 복사 붙여넣기 화살표 그리스',
      signs: {
        equals: '같음',
        notEqual: '다름',
        atMost: '이하',
        arrow: '이면, 로',
        and: '그리고',
        or: '또는',
        not: '아님',
        lambda: '람다',
        cons: '앞에 추가',
        mapsTo: '대응',
        always: '항상 참',
        never: '항상 거짓',
        nat: '자연수',
        int: '정수',
        input: '입력',
        instance: '인스턴스',
        name: '이름',
        level: '레벨',
        chain: '연쇄',
      },
    },
  },

  end: {
    unofficial:
      '이 사이트는 비공식입니다. Anthropic이 제작하거나 검수한 것이 아닙니다. Rattle은 막 공개된 언어라 계약 문법이 계속 바뀔 수 있어요.',
    license: (repository, license) =>
      `긴 코드 예제는 <a href="${repository}">공식 저장소</a> 출처입니다. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: '시작 페이지로 가기',
  },

  paper: {
    intro: '자꾸 다시 찾아보게 되는 내용을 한곳에 모았어요.',
    moreFiles: '프로젝트 파일 더 보기',
    howToCopy: '코드를 복사하려면 웹 페이지의 복사 버튼을 쓰세요.',
    unofficial: '비공식: Anthropic이 제작하거나 검수한 것이 아닙니다.',
    madeOn: (date) => `${date} 제작. Rattle은 막 공개된 언어라 계약 문법이 계속 바뀔 수 있어요.`,
  },

  script: {
    found: (n) => plural('ko', n, { other: `${n}개 항목, 관련도순` }),
    foundAloud: (n) => plural('ko', n, { other: `${n}개 항목에서 찾았습니다.` }),
    closestAloud: (n) =>
      plural('ko', n, { other: `이 단어를 모두 포함하는 항목은 없습니다. 가장 가까운 결과 ${n}개입니다.` }),
    nothing: (asked) => `“${asked}”에 관한 내용이 없어요. “반복문”처럼 단어 하나를 넣거나 목록에서 골라 보세요.`,
    copied: '복사됨',
    selectIt: '선택해서 복사하세요',
    copiedSign: (sign) => `${sign} 복사됨`,
    cannotCopy: '이 브라우저에서는 자동 복사가 안 돼요. 텍스트를 직접 선택해 복사하세요.',
  },

  search: {
    small: '은 는 이 가 을 를 의 에 에서 으로 로 와 과 도 만 나 저 우리 너 당신 어떻게 뭐 무엇 어떤 누가 왜 제발 좀',
    soft: '? 하면 또는 그리고 사용 쓰기 필요 원해 만들기 쓰다 말하다 보여주다 있다 넣다 몇 많이 못 안 뭔가 것 알다 배우다 뜻 작동하다 예제 rattle 방법',
    optional: '안 못 아니',
    failing: {
      lists: [
        [
          '작동',
          '동작',
          '컴파일',
          '빌드',
          '통과',
          '실행',
          '증명',
          '닫히지',
          '돌아가지',
          '되지',
          '안',
          '못',
          '안돼',
          '안됨',
        ],
        [
          '안',
          '안돼',
          '안돼요',
          '안됨',
          '안됩니다',
          '않아요',
          '않음',
          '않습니다',
          '못해요',
          '못함',
          '실패',
          '오류',
          '에러',
          '막힘',
        ],
      ],
      means: '실패',
    },
    endings: '은 는 이 가 을 를 의 에 로 도 만 들 해요 요 다',
    stem: 2,
  },
};
