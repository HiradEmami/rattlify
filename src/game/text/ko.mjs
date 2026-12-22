// 게임 Stampede!의 한국어 텍스트입니다. Stampede!, Ra, Rattle 및 코드(x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede)는 그대로 둡니다.
import { plural } from '../../shared/plural.mjs';

export default {
  language: '언어',

  title: 'Stampede! 증명에 관한 게임',
  description:
    '숫자들이 길 위로 몰려와요. 다리에 닿기 전에 규칙을 어기는 숫자를 눌러 막으세요. 256개가 한꺼번에 쏟아져 증명만이 답이 될 때까지요.',

  intro: '규칙을 어기는 숫자를 눌러 막으세요, <span>다리에 닿기 전에요.</span>',
  play: '플레이',
  endlessRounds: '무한 라운드',
  puzzles: '차분한 퍼즐 해 보기',
  startPage: '시작 페이지',

  noScript: { why: '이 게임은 JavaScript가 필요한데, 브라우저에서 꺼져 있어요.', link: '시작 페이지로 가기' },

  labels: { canvas: '번호가 붙은 주자들이 달리는 다리 앞 도로', otherPages: '다른 페이지', pause: '일시 정지' },

  script: {
    sound: '소리',
    slower: '천천히 달리기',
    best: (score) => `최고 점수는 ${score}점이에요.`,

    prove: {
      button: '증명하기!',
      done: '증명됨',
      ready: '증명하기',
      notReady: (written, all) => `증명하기. 증명 ${all}부분 중 ${written}부분 작성됨`,
    },

    planks: (left, all) => `널빤지 ${all}개 중 ${left}개 남음`,
    across: (n) => `${n}명 통과`,

    rules: {
      small: {
        title: (n) => `${n}보다 작은 수`,
        road: (n) => `${n} 미만`,
        no: (x, n) => `${x}은(는) ${n}보다 작지 않아요.`,
        yes: (x, n) => `${x}은(는) ${n}보다 작아요.`,
        explain: (n) => `x는 주자의 숫자예요. 다리는 x가 ${n}보다 작길 원해요.`,
      },
      upto: {
        title: (n) => `${n} 이하`,
        road: (n) => `${n} 이하`,
        no: (x, n) => `${x}은(는) ${n}보다 커요.`,
        yes: (x, n) => `${x}은(는) ${n}보다 작아요.`,
        allowedNow: (n) => `이제 ${n}도 건널 수 있어요.`,
        equal: (n) => `${n}은(는) ${n}보다 크지 않아요.`,
        explain: (n) => `≤는 “작거나 같음”을 뜻하므로 ${n}도 건널 수 있어요.`,
      },
      not: {
        title: (n) => `${n} 빼고 전부`,
        road: (n) => `${n} 제외`,
        no: (n) => `${n}만 유일하게 건널 수 없어요.`,
        yes: (x, n) => `${x}은(는) ${n}이(가) 아니에요.`,
        explain: (n) => `≢는 “같지 않음”을 뜻해요. ${n}만 막으면 돼요.`,
      },
      even: {
        title: '짝수만 통과',
        road: '짝수',
        no: (x) => `${x}은(는) 홀수예요.`,
        yes: (x) => `${x}은(는) 짝수예요.`,
        explain: '짝수는 0, 2, 4, 6, 8로 끝나요. %는 나눈 나머지예요: 7 % 2는 1, 8 % 2는 0. ≡는 “같음”이에요.',
      },
      tens: {
        title: '0, 10, 20 …만 통과',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x}은(는) 0이 아니라 ${digit}(으)로 끝나요.`,
        yes: (x) => `${x}은(는) 0으로 끝나요.`,
        zero: '0 % 10은 0이에요.',
        explain: '0으로 끝나는 수들이에요. %는 나눈 나머지예요: 25 % 10은 5, 30 % 10은 0. ≡는 “같음”이에요.',
      },
      between: {
        title: (a, b) => `${a}부터 ${b}까지`,
        road: (a, b) => `${a}~${b}`,
        tooSmall: (x, a) => `${x}은(는) ${a}보다 작아요.`,
        tooBig: (x, b) => `${x}은(는) ${b}보다 커요.`,
        yes: (x, a, b) => `${x}은(는) ${a}부터 ${b} 사이예요.`,
        explain: '두 규칙 사이의 ×는 “그리고”를 뜻해요. 둘 다 참이어야 해요.',
      },
      place: {
        title: (last) => `자리 0부터 ${last}까지`,
        road: (last) => `0~${last}`,
        no: (i, last) => `${i}번 자리는 없어요, 마지막은 ${last}번이에요.`,
        yes: (i) => `${i}번 자리는 리스트 안에 있어요.`,
        explain: (count, last) => {
          const inWords = { 3: '세', 4: '네', 5: '다섯', 6: '여섯', 7: '일곱' }[count];
          return `주자에게는 칸 아래 굵은 자리 번호가 있어요. 0부터 세므로 ${inWords} 자리의 마지막은 ${last}번이에요.`;
        },
      },
      sum: {
        title: '합쳐서 255 이하',
        road: '합 255↓',
        no: (a, b, sum) => `${a} + ${b}는 ${sum}, 255를 넘어요.`,
        yes: (a, b, sum) => `${a} + ${b}는 ${sum}뿐이에요.`,
        explain: '주자마다 숫자가 둘이에요. u8은 255가 끝이라 a + b가 넘으면 못 들어가요.',
      },
      order: {
        title: '앞의 수가 크지 않게',
        road: 'low, high',
        no: (a, b) => `${a}이(가) ${b}보다 커요.`,
        yes: (a, b) => `${a}이(가) ${b}보다 작아요.`,
        equal: (a) => `${a}와 ${a}는 같으니 괜찮아요.`,
        explain: '주자마다 low와 high 두 숫자가 있어요. ≤는 같은 수도 통과시켜요.',
      },
      nobody: {
        title: '0보다 작은 수',
        road: '0 미만',
        no: (x) => `${x}은(는) 0보다 작지 않아요. 아무도 그렇지 않아요.`,
        explain: '누르기 전에 생각해 보세요. 여기서 누가 건널 수 있을까요?',
        after: '아무도 건너지 못했어요. 아무도 지킬 수 없는 규칙은 완벽한 증명이 있어도 쓸모가 없어요.',
      },
      everybody: {
        title: '255 이하',
        road: '255 이하',
        yes: (x) => `${x}은(는) 괜찮아요. u8은 절대 255를 넘지 않아요.`,
        explain: '누르기 전에 생각해 보세요. x는 u8이라 0부터 255까지예요.',
        after: '모두 건널 수 있어요. u8은 255를 넘지 않거든요. 이 규칙은 아무것도 요구하지 않았어요.',
      },
    },

    pops: {
      close: (points) => `아슬! +${points}`,
      saved: (points) => `휴! +${points}`,
      double: (points) => `더블! +${points}`,
      strike: (points) => `스트라이크! +${points}`,
      oops: '앗!',
      lazy: (points) => `딱 맞네! +${points}`,
      turnBack: (n, points) => plural('ko', n, { other: `${n}명 퇴각! +${points}` }),
    },

    say: {
      stop42: { tap: '42를 막아요! 눌러 보세요.', keys: '42를 막아요! ↓ 키를 누르세요.' },
      let3Cross: '좋아요! 다음은 3이에요. 10보다 작으니 보내 주세요.',
      keep3: '아니요, 3은 보내 주세요! 10보다 작잖아요.',
      lessonDone: '잘했어요! 막을 때마다 제가 증명을 쓸 시간이 생겨요. 나쁜 숫자를 막아요!',

      waves: [
        '규칙을 어기는 숫자를 모두 눌러 막으세요!',
        '노란 띠 위에서 맞히면 점수가 더 높아요!',
        '앞의 주자를 맞히면 뒤의 나쁜 주자도 함께 쓰러져요.',
        '마지막 자리 숫자를 보세요.',
        '조심하세요, 차선을 바꾸는 주자도 있어요.',
      ],

      proofAsGift: '증명이 다 됐어요! 자, 몰려옵니다 …',
      tooMany: { tap: '너무 많아요! “증명하기”를 누르세요.', keys: '너무 많아요! 스페이스바를 누르세요.' },
      proofReady: {
        tap: '증명이 준비됐어요. “증명하기”를 누르세요!',
        keys: '증명이 준비됐어요. 스페이스바를 누르세요!',
      },
      proofStillReady: {
        tap: '증명이 아직 준비돼 있어요. “증명하기”를 누르세요!',
        keys: '증명이 아직 준비돼 있어요. 스페이스바를 누르세요!',
      },
      proved: '증명 완료! 이제 새 “if”를 통과한 좋은 숫자만 와요. 눌러서 보너스 점수를 받으세요!',

      sorry: (number, why) => `미안해요, ${number}! ${why}`,
      unchecked: (why) => `다리는 검사하지 않아요. ${why}`,
      hidden: '잠깐! 아직 숫자가 안 보여요.',

      lazy: (points) => `느린 주자는 통과해도 됐어요. 기다린 보너스 ${points}점!`,
      boxesFell: (last) => `칸이 떨어져 나갔어요! 이제 마지막 자리는 ${last}번이에요.`,

      wellDone: ['잘했어요!', '멋져요!', '다리가 무사해요!'],
      didNotLook: '봤죠? 저는 한 명도 쳐다보지 않았어요.',
      mendedPlank: '널빤지 하나를 고쳐 뒀어요.',
      mendedCracks: '금 간 곳을 손봤어요.',
      mendedRound: '실수 없음! 그래서 다리를 조금 고쳤어요.',

      allAtOnce: '256개가 한꺼번에! 빨리 눌러요!',
      smallerThan200: (x) => `${x}은(는) 200보다 작아요!`,
      stop: (caught) => `멈춰요! 56개 중 ${caught}개를 막았어요. 손으로는 불가능해요. 증명하세요!`,
      openRoad: '증명 완료! “if”가 나쁜 숫자들을 돌려보내요. 이제 아무도 지킬 필요가 없어요.',
    },

    cards: {
      sign: {
        over: '다리의 조건',
        mayCross: '통과 가능',
        tapIt: '누르세요!',
        keys: '키 조작: ← ↓ → 각 차선 첫 주자 막기. 스페이스바는 “증명하기”.',
        go: '시작!',
      },
      pause: {
        title: '일시 정지',
        rules: '규칙을 어기는 주자를 눌러 막으세요. 노란 띠 위에서 점수가 가장 높아요. 잘못 누르면 널빤지에 금이 가요.',
        proof: '막을 때마다 Ra가 증명을 써요. 준비되면 “증명하기”를 누르세요.',
        keys: '키 조작: ← ↓ → 각 차선 첫 주자 막기. 스페이스바는 “증명하기”, P는 일시 정지.',
        goOn: '계속하기',
        stop: '게임 그만두기',
      },
      lost: {
        title: '다리가 무너졌어요',
        tappedGoodOne: (why) => `통과할 수 있는 주자를 눌렀어요. ${why}`,
        again: (wave) => `${wave}웨이브 다시 도전`,
        back: '처음으로 돌아가기',
        newBest: (round) => `새 최고 기록! ${round}라운드까지 갔어요.`,
        notBest: (round, missing, points) =>
          plural('ko', missing, { other: `${round}라운드까지 갔어요. ${points}점만 더 얻으면 새 기록이에요!` }),
        playAgain: '다시 플레이',
      },

      big: {
        ready:
          '정말 잘하시네요! 하지만 u8은 0부터 255까지 어떤 수든 될 수 있고, 이제 256개가 <strong>한꺼번에</strong> 몰려와요.',
        start: '덤벼라!',
      },
      fail: {
        stamp: '빌드되지 않아요',
        why: '<code>cross</code>는 <code>x &lt; 200</code>이 필요하고 호출자가 이를 보장해야 해요. <code>stampede</code>는 아무 x나 받으니 보장이 안 돼요. 그래서 빌드가 멈추고 이런 프로그램은 애초에 실행되지 않아요.',
        check: '먼저 “if”로 검사하기',
      },
      builds: {
        stamp: '빌드 성공',
        why: '<code>if</code> 안에서는 x가 언제나 200보다 작아요. 그 근거 하나로 모든 256개 숫자에 대한 증명이 출발 전에 단번에 끝나요.',
        open: '길 열기!',
      },
      end: {
        title: '200명이 모두 건넜어요!',
        missed: (watched, missed) => {
          const runners = plural('ko', watched, { other: `주자 ${watched}명` });
          const badOnes = plural('ko', missed, { other: `나쁜 숫자 ${missed}개` });
          return `${runners}을 직접 지켜보다가 ${badOnes}를 놓쳤어요.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('ko', watched, { other: `주자 ${watched}명` });
          const goodOnes = plural('ko', stopped, { other: `좋은 숫자 ${stopped}개` });
          return `${runners}을 직접 지켜보며 나쁜 숫자는 다 막았지만 ${goodOnes}를 잘못 막았어요.`;
        },
        perfect: (watched) => {
          const runners = plural('ko', watched, { other: `주자 ${watched}명` });
          return `${runners}을 직접 지켜보며 하나도 놓치지 않았어요. 눈썰미가 대단해요!`;
        },
        caughtAll: '마지막 라운드의 나쁜 숫자 56개까지 다 잡았어요. 와우! “if”가 있으면 그럴 필요도 없죠.',
        caughtSome: (caught, rest) =>
          `마지막 라운드에서 나쁜 숫자 56개 중 ${caught}개를 잡았어요. 나머지 ${rest}개는 “if”가 돌려보냈고 아무도 지킬 필요가 없었어요.`,
        caughtNone: '마지막 라운드에서는 “if”가 나쁜 숫자 56개를 모두 돌려보냈고 아무도 지킬 필요가 없었어요.',
        proof: (lastRound) =>
          `${lastRound} Ra는 아무도 달리기 전에 증명했어요. 같은 증명으로 수십억 명도 막을 수 있어요.`,
        inARow: '최대 연속 기록',
        keepGoing: '계속하기',
        learn: 'Rattle 배우기',
      },

      pick: {
        over: (round) => `라운드 ${round}`,
        title: '어느 표지판을 고를까요?',
        faster: '라운드마다 빨라져요. 실수 없이 끝내면 널빤지 하나를 고쳐 드려요.',
        normal: '기본 점수',
        double: '점수 2배',
        stop: '여기서 멈추기',
      },

      score: '점수',
      bestScore: '최고 점수',
    },

    copy: {
      button: '내 결과 복사',
      done: '복사됨',
      failed: '복사하지 못했어요',
      lost: (score, round, number) =>
        `Stampede!에서 ${score}점을 얻고 ${round}라운드까지 갔다가 ${number}에게 당했어요. 나보다 잘할 수 있나요?`,
      won: (watched, missed) =>
        `Stampede!에서 주자 ${watched}명을 지켜보고 ${missed}명을 놓쳤어요. 증명은 한 명도 안 보고 하나도 안 놓쳤대요.`,
    },
  },
};
