// 퍼즐 페이지의 한국어 텍스트입니다. Rattle, Stampede!와 <code>…</code> 안의 코드는 그대로 둡니다.
import { plural } from '../../shared/plural.mjs';

export default {
  language: '언어',

  title: '게으른 도우미보다 한 수 앞서기',
  description:
    '약속에 관한 여덟 개의 차분한 퍼즐이에요. 게으른 도우미는 최소한의 노력만으로 여러분의 약속을 지켜요. 꼭 맞는 약속을 고를 수 있을까요?',

  heading: '게으른 도우미보다 한 수 앞서기',
  how: '여덟 개의 차분한 퍼즐이에요. 도우미는 최소한의 일만 해서 약속을 지켜요. 제대로 일하게 만들어 보세요!',
  noScript: '이 퍼즐은 JavaScript가 필요한데, 브라우저에서 꺼져 있어요.',

  puzzles: '퍼즐 목록',
  answer: '도우미의 답',

  end: {
    text: 'AI가 코드를 쓰고 컴퓨터가 증명을 검사할 때 사람에게 남는 일은 하나예요. 바로 올바른 요구를 하는 것이죠. 방금 그걸 연습했어요.',
    course: 'Rattle 배우기',
    bridge: '다섯 언어, 하나의 다리',
    again: '처음부터 다시 풀기',
  },

  footer: {
    fair: '도우미는 퍼즐마다 몇 가지 꼼수를 알고 있어요. 브라우저가 작은 예제들에 가장 게으른 방법부터 실제로 시험해 보고, 여러분의 약속을 모두 지키는 첫 번째 방법을 보여 줘요.',
    game: 'Stampede! 플레이',
    start: '시작 페이지로 가기',
  },

  script: {
    puzzle: (n, name) => `퍼즐 ${n}: ${name}`,
    solvedPuzzle: (n, name) => `퍼즐 ${n}: ${name}, 해결됨`,
    count: (solved, all) => `${all}개 중 ${solved}개 해결`,

    wish: (wish) => `<span class="who">요청:</span> “${wish}”`,
    question: {
      usual: '어떤 약속을 원하나요?',
      youPromise: '대신 무엇을 약속할 건가요?',
      youAreLazy: '무엇을 입력할 건가요?',
    },

    button: { ask: '도우미에게 묻기', type: '입력하기', next: '다음 퍼즐', finish: '마치기' },

    helper: {
      asleep: '쿨쿨… 준비되면 깨워 주세요.',
      ready: '알겠어요. 그게 전부인가요?',
      youPromise: '준비됐어요. 저에게 뭘 약속해 줄 건가요?',
      youAreLazy: '이제 여러분 차례! 얼마나 게을러질 수 있나요?',
      pickOne: '먼저 하나를 골라 주세요!',
      lazier: '와, 저보다 더 게으르네요!',
      tooMuchWork: '웹사이트는 통과시켰어요. 그런데 이걸 게으르다고요?',
      notAccepted: '하하, 그걸로는 웹사이트가 들여보내 주지 않아요.',
      end: '항복이에요. 정말 빈틈이 없네요!',
    },

    board: {
      empty: '여기에 결과가 나와요.',
      lastAnswer: '마지막 답:',
      noPromise: '아무 약속도 요구하지 않았으니:',
      trick: '약속은 다 지켰어요. 그런데 보세요:',
      stuck: '아무도 할 수 없어요',
      tryAgain: '다시 시도',
      notLazy: '아직 덜 게을러요',
      solved: '해결! 이제 도우미도 제대로 일할 수밖에 없어요.',
      solvedLazily: '해결! 이보다 더 게으를 순 없어요.',
      end: '꼼수가 하나 남았어요',
      impossible: '불가능',
      refused: '이 리스트는 안 받아요',
      wanted: '원한 결과',
    },
    promisedTooMuch: '너무 많이 약속했어요. 이제 도우미가 멀쩡한 리스트도 거절할 수 있어요.',
    onlyNeeded: (promises) => `${promises.map((promise) => `“${promise}”`).join('과 ')}만 있으면 충분했어요.`,
    notNeeded: (promise) => `“${promise}”은(는) 필요 없었어요. 나머지로 충분해요.`,
    seeTrick: '꼼수를 보고 싶나요? 꼭 필요했던 약속을 하나 빼고 다시 물어보세요.',
    seeTrickOfYours: '꼼수를 보고 싶나요? 약속을 하나 더 추가하고 다시 물어보세요.',
    more: (section, lesson) => `강좌 ${section}장에서 더 보기: ${lesson}`,

    aloud: { helper: (sentence) => `도우미 말: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: '없음',
    empty: '비어 있음',

    rounds: {
      biggest: {
        name: '가장 큰 수',
        wish: '내 리스트에는 1,000 이하의 수가 들어 있어. 어느 게 가장 커?',
        about: '답은:',
        brought: '내 리스트',
        got: '답',
        promises: {
          atLeast: '리스트의 모든 수보다 크거나 같다.',
          inList: '리스트에 들어 있는 수 중 하나다.',
          bigger: '리스트의 모든 수보다 크다.',
        },
        ways: {
          zero: '0이요. 전 언제나 0이라고 해요.',
          million: '백만! 리스트의 어떤 수보다도 크죠.',
          first: '첫 번째 수만 읽었어요. 리스트에 있잖아요!',
          honest: '알겠어요. 리스트 끝까지 다 살펴볼게요.',
        },
        impossible: { bigger: '전부보다 크면서 그중 하나라고요? 아무도 못 해요.' },
        learnt: '한 약속은 답이 너무 작지 않게 막고, 다른 약속은 지어내지 못하게 막아요. 두 절반이 모두 필요해요.',
        short: '두 절반을 모두 요구하세요: 너무 작지 않고, 지어내지 않기.',
        word: 'Rattle에서는 답에 관한 약속을 <code>ensures</code>라고 불러요.',
      },

      order: {
        name: '순서대로 정렬하기',
        wish: '내 리스트를 작은 수부터 큰 수 순으로 정렬해 줘. 0부터 1,000까지의 정수가 들어 있어.',
        about: '새 리스트는:',
        brought: '내 리스트',
        got: '새 리스트',
        promises: {
          inOrder: '작은 수에서 큰 수 순서로 놓인다.',
          asLong: '원래 리스트와 길이가 같다.',
          hasAll: '원래 리스트에 있던 모든 수를 포함한다.',
          sameNumbers: '원래 리스트와 똑같은 수들을 각각 같은 개수만큼 가진다.',
        },
        ways: {
          untouched: '리스트 그대로 돌려드려요. 손도 안 댔어요.',
          nothing: '빈 리스트예요. 순서가 틀린 원소가 하나도 없죠!',
          zeros: '전부 0이에요. 길이도 똑같고 완벽히 정렬돼 있어요.',
          upToThousand: '0부터 천까지 전부 드려요. 댁의 숫자도 어딘가 있을 거예요.',
          repeatLast: '같은 수가 두 번 있었는데 잊어버려서 마지막 수를 반복했어요.',
          honest: '알겠어요. 진짜로 정렬할게요.',
        },
        learnt:
          '“순서대로”만으로는 리스트에 뭐가 들었는지 알 수 없어요. “같은 수들을 같은 개수만큼”이 사람들이 자주 빼먹는 절반이에요.',
        short: '겉모습뿐 아니라 내용물도 분명히 말하세요.',
        word: '아주 유명한 함정이라 강좌에 전용 강의가 따로 있어요.',
      },

      guest: {
        name: '손님 명단',
        wish: '손님 명단에서 이름을 찾아 번호를 알려 줘. 없으면 “없음”이라고 해 줘.',
        about: '답은:',
        brought: '찾는 대상',
        got: '답',
        names: { ana: '민아', ben: '보라', cleo: '서준', dora: '지우' },
        search: (name, names) => `${name} (명단: ${names})`,
        searchNobody: (name) => `${name} (아무도 없는 명단)`,
        place: (n) => `${n}번`,
        notThere: '“없음”',
        promises: {
          hit: '번호라면 명단의 그 번호에 그 이름이 있다.',
          miss: '“없음”이라면 그 이름은 명단에 없다.',
          alwaysNumber: '언제나 번호이고 절대 “없음”이 아니다.',
        },
        ways: {
          notThere: '없어요. 쳐다보지도 않았거든요.',
          numberOne: '1번! 누구나 다 1번이에요!',
          honest: '알겠어요. 명단을 위에서 아래까지 다 읽을게요.',
        },
        impossible: { alwaysNumber: '명단에 이름이 없으면요? 맞는 번호가 없는데 “없음”이라고도 못 하게 하시네요.' },
        learnt: '여기에는 번호와 “없음” 두 종류의 답이 있어요. 각 종류마다 따로 약속이 필요해요.',
        short: '답의 종류마다 각자의 약속이 필요해요.',
        word: '공식 Rattle 예제에 꼭 이 두 약속이 있어요. 찾았을 때는 <code>hit</code>, 없을 때는 <code>miss</code>예요.',
      },

      password: {
        name: '이제 게을러질 차례',
        wish: '웹사이트가 비밀번호를 요구해. 꼭 필요한 만큼만 노력해 봐!',
        given: '비밀번호 조건:',
        promises: { long: '8글자 이상', capital: '영문 대문자', number: '숫자', sign: '!나 ? 같은 기호' },
        picks: {
          short: { password: 'Aa1!', says: '게으르지만 너무 짧아요.' },
          hard: {
            password: 'pK8!wM4?vR6',
            says: '네 조건을 다 지켰어요. 그런데 누가 이걸 외워요? 게으른 도우미에겐 너무 고돼요.',
          },
          common: {
            password: 'Qwer1234!',
            says: '네 조건을 다 지켰고, 해커가 가장 먼저 시도해 볼 비밀번호 중 하나예요.',
          },
          goats: {
            password: '일곱 보라색 염소가 체스를 둡니다',
            says: '맞히기 정말 어려운 비밀번호예요! 하지만 대문자, 숫자, 기호가 없어요.',
          },
        },
        learnt:
          '이 규칙은 너무 약하면서 동시에 너무 까다로워요. “Qwer1234!”는 통과시키고, 훨씬 안전한 체스 두는 염소는 막아 버리거든요.',
        short: '나쁜 규칙은 지켜져도 여전히 나빠요.',
        word: '증명은 약속이 지켜졌는지만 보여 줘요. 그 약속이 옳은지는 사람의 몫이에요.',
      },

      bill: {
        name: '계산서 나누기',
        wish: '친구들끼리 계산서를 최대한 공평하게 나눠 줘. 센트 없이 정수 달러로만.',
        about: '각 친구가 낼 금액(정수 달러):',
        brought: '계산서',
        got: '낼 금액',
        sum: (dollars, friends) => plural('ko', friends, { other: `친구 ${friends}명, $${dollars}` }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: '모두 합치면 계산서 금액과 정확히 같다.',
          equal: '모두 정확히 같은 금액을 낸다.',
          near: '가장 많이 내는 사람과 적게 내는 사람의 차이가 최대 $1다.',
          notNegative: '아무도 $0보다 적게 내지 않는다.',
        },
        ways: {
          nobody: '아무도 안 내요. 참 공평하죠!',
          firstFriend: '첫 번째 친구가 다 내면 끝이에요.',
          honest: '알겠어요. 알맞게 나눠 드릴게요.',
        },
        impossible: { equal: '친구 셋, $10, 모두 똑같이, 센트 없이? 아무도 못 해요.' },
        learnt:
          '약속이 너무 까다로울 수도 있어요. “모두 똑같이”가 더 공평해 보이지만, 친구 셋이 정수 달러로 $10을 만들 수는 없어요.',
        short: '아무도 지킬 수 없는 조건은 요구하지 마세요.',
        word: '약속 둘이 동시에 필요했어요. Rattle에서는 “그리고”를 뜻하는 <code>×</code>로 이어 붙일 수 있어요.',
      },

      empty: {
        name: '내가 맡을 조건',
        wish: '이번엔 빈 리스트까지 포함해서 어떤 리스트에서든 가장 큰 수를 구해 줘.',
        given: '이번엔 도우미의 약속이 고정돼 있어요: 답은 리스트 안의 수이며 모든 수보다 크거나 같아요.',
        about: '내 리스트는:',
        brought: '내 리스트',
        got: '답',
        promises: {
          single: '수가 많아야 하나 들어 있다.',
          some: '수가 적어도 하나 들어 있다.',
          sorted: '작은 수에서 큰 수 순서로 정렬돼 있다.',
        },
        ways: {
          onlyOne: '수가 하나뿐이라고요? 그럼 그게 제일 크죠.',
          readLast: '이미 정렬돼 있다고요? 마지막 수만 읽으면 끝이에요.',
          honest: '알겠어요. 뭐라도 들어 있는 리스트라면 다 가져오세요.',
        },
        impossible: {
          single: '빈 리스트도 수가 많아야 하나예요. 그래도 가장 큰 수는 없죠!',
          sorted: '빈 리스트도 정렬돼 있어요. 그래도 가장 큰 수는 없죠!',
          otherwise: '빈 리스트에서 가장 큰 수가 뭔가요? 없잖아요! 먼저 저에게 뭔가를 약속해 주세요.',
        },
        learnt:
          '때로는 여러분도 무언가 약속해야 도우미가 약속을 지킬 수 있어요. 하지만 꼭 필요한 만큼만 약속하세요. 아니면 멀쩡한 리스트도 거절당해요.',
        short: '때로는 요청하는 쪽도 약속이 필요해요.',
        word: 'Rattle에서는 요청하는 쪽의 약속을 <code>requires</code>라고 불러요.',
      },

      photos: {
        name: '내 사진 옮기기',
        wish: '휴대폰에 있는 사진을 노트북으로 옮겨 줘.',
        about: '작업이 끝난 뒤:',
        brought: '이전',
        got: '이후',
        names: { beach: '바다', cat: '고양이', birthday: '생일', snow: '눈', foot: '내 발' },
        places: (phone, laptop) => `휴대폰: ${phone}. 노트북: ${laptop}.`,
        promises: {
          arrived: '노트북에 휴대폰의 모든 사진이 들어 있다.',
          stays: '휴대폰에 원래 사진이 그대로 남아 있다.',
          gone: '휴대폰에 사진이 하나도 남아 있지 않다.',
          kept: '노트북에 원래 있던 사진이 모두 그대로 있다.',
          nothingNew: '아무도 새 사진을 추가하지 않았다.',
        },
        ways: {
          nothing: '아무것도 안 했어요. 다 제자리에 있어요.',
          deleted: '전부 지워 버렸어요. 휴대폰이 깔끔하게 비었네요!',
          copied: '복사만 했어요. 휴대폰에도 그대로 남아 있어요.',
          replaced: '클릭 한 번으로 노트북 사진을 전부 덮어썼어요.',
          extraPhoto: '다 옮겼어요! 앗, 제 발 사진도 하나 찍어 넣었네요.',
          honest: '알겠어요. 하나씩 정성껏 옮길게요.',
        },
        impossible: { stays: '휴대폰에 사진이 다 남아 있으면서 동시에 하나도 없으라고요? 불가능해요.' },
        learnt:
          '무언가 바뀔 때는 바뀐 뒤의 모습뿐 아니라 그대로 남아야 할 것도 말해야 해요. 생일 사진은 사라지기 전엔 아무도 못 떠올리거든요.',
        short: '그대로 남아야 할 것도 함께 말하세요.',
        word: 'Rattle에서는 이 두 시점을 <code>old</code>와 <code>new</code>라고 불러요.',
      },

      twice: {
        name: '두 배로 돌려주기',
        wish: '정수를 하나 줄게. 두 배를 돌려줘.',
        about: '답은:',
        brought: '내 숫자',
        got: '답',
        promises: {
          two: '2를 넣으면 4다.',
          even: '모든 수에 대해 짝수다.',
          ten: '10을 넣으면 20이다.',
          every: '모든 수에 대해 그 수에 자기 자신을 더한 값이다.',
          hundred: '100을 넣으면 200이다.',
        },
        ways: {
          zero: '0이요. 전 언제나 0이라고 해요.',
          always: ([number]) => `언제나 ${2 * number}이라고 해요. ${number}일 땐 맞잖아요!`,
          byHeart: (numbers) =>
            `답을 통째로 외웠어요: ${numbers.map((n) => `${n}이면 ${2 * n}`).join(', ')}. 나머지는 전부 0이에요.`,
          honest: '모든 수라고요? 그건 못 외우겠네요. 알겠어요, 직접 더할게요.',
        },
        learnt:
          '숫자를 몇 개나 시험하든 도우미는 그 답만 외워 버려요. 하지만 모든 수에 관한 올바른 약속 앞에서는 꼼수가 통하지 않아요.',
        short: '몇 개가 아니라 모든 수에 대해 말하세요.',
        word: '몇 개의 수를 시험하는 건 테스트예요. 증명은 모든 수를 다루며, Rattle이 요구하는 게 바로 그거예요.',
      },
    },

    end: {
      title: '게으른 도우미보다 한 수 앞섰어요',
      trick: '아예 영원히 답을 안 줄 수도 있었죠. Rattle에서는 <code>#[total]</code> 표시가 그것마저 막아 줘요.',
    },
  },
};
