// 시작 페이지의 한국어 텍스트입니다. Rattle, Stampede!, Anthropic 이름은 그대로 둡니다.
import { plural } from '../../shared/plural.mjs';

export default {
  language: '언어',
  christmas: '크리스마스 장식',
  projects: {
    mac: 'Rattle로 Mac 네이티브 앱을 만들어 보세요(베타).',
    heading: 'Rattle 오픈 소스 프로젝트',
    compiler: '커뮤니티에서 개발하는 컴파일러와 미리 빌드된 버전을 살펴보세요.',
    packages: '프로젝트에 필요한 패키지를 찾고 의존성을 관리하세요.',
    editor: '편집기에서 아직 증명해야 할 내용을 확인하세요.',
    exercises: '작은 프로그램을 고치고 약속대로 작동하는지 증명해 보세요.',
    more: '<bdi>Awesome Rattle</bdi>에서 더 보기',
  },
  community: {
    invite: 'Rattlify가 마음에 드셨나요? 별을 누르면 다른 분들도 더 쉽게 찾을 수 있어요.',
    star: 'GitHub에서 별 주기',
    follow: 'HiradEmami 팔로우',
  },

  title: 'Rattle 만나기',
  description:
    'Rattle은 약속이 증명되어야만 프로그램을 빌드하는 프로그래밍 언어예요. 다섯 언어가 다리를 건너는 모습을 보고, 숫자들의 질주를 막거나 무료 강좌로 배워 보세요.',

  first: {
    heading: 'Rattle 만나기',
    about: '코드가 약속을 지킨다는 것을 증명하는 Anthropic의 언어, Rattle의 비공식 안내서예요.',
    compiler: '컴파일러 검증과 다운로드',
    bridge: '다리부터 보기',
    how: '어떻게 작동하나요?',
  },

  tiles: {
    bridge: {
      title: '다리',
      about: '다섯 언어가 빠진 널빤지를 만나요. 각자 어떻게 대처하는지 보세요.',
      short: '빠진 널빤지',
      go: '보기',
    },
    game: {
      title: '게임',
      about: 'Stampede! 규칙을 어기는 숫자를 재빨리 눌러 막아 보세요.',
      short: 'Stampede!',
      go: '플레이',
    },
    course: {
      title: '강좌',
      about: (n) => plural('ko', n, { other: `코드를 조금이라도 써 본 분을 위한 ${n}개의 짧은 강의예요.` }),
      short: (n) => plural('ko', n, { other: `${n}개 짧은 강의` }),
    },
    cheatsheet: {
      title: '요약표',
      about: '필요할 때 바로 찾아보거나, 포스터와 마우스 패드로 인쇄해 보세요.',
      short: '빠르게 찾아보기',
      go: '열기',
    },
  },

  introduction: {
    heading: '어떻게 작동하나요?',
    steps: [
      {
        title: '누군가 약속을 적어요',
        text: '“두 숫자 중 더 큰 값을 돌려준다.” 짧기 때문에 사람이 올바른 요구인지 직접 확인할 수 있어요.',
      },
      {
        title: '누군가 코드와 증명을 써요',
        text: '직접 써도 되고 AI가 써도 돼요. 둘 다 길어질 수 있지만, 모든 줄을 다 읽을 필요는 없어요.',
      },
      {
        title: '컴퓨터가 증명을 검사해요',
        text: '증명은 코드가 모든 숫자에서 약속을 지킨다는 걸 보여 줘요. <span class="nb">테스트는 몇 가지만 시험할 뿐이에요.</span>',
      },
    ],
    example: '단순 데모예요. 증명은 다른 파일에 있어요.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle은 실험 단계이므로 아직 실제 제품에는 쓰지 마세요. <strong>처음이신가요?</strong> 먼저 <a href="${bridge}">다리</a>를 보고, <a href="${game}">게임</a>을 즐기거나 <a href="${puzzles}">여덟 개의 차분한 퍼즐</a>을 풀어 보세요. 강좌와 요약표는 직접 Rattle을 작성할 때 유용해요.`,
  },

  footer: '이 사이트는 비공식입니다. Anthropic이 제작하거나 검수한 것이 아닙니다.',

  script: {
    learn: '배우기',
    goOn: '계속하기',
    proved: '✓ 증명 완료. 프로그램이 만들어졌어요.',
    broken: '✗ 약속이 깨졌어요. 프로그램이 만들어지지 않아요.',
    breakIt: '코드 망가뜨리기',
    repairIt: '코드 고치기',
  },
};
