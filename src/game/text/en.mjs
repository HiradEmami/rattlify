// All words of the game Stampede! To translate it, copy this file, for example to fr.mjs, and translate what stands in quotes.
// Not translated: the names Stampede!, Ra and Rattle, and everything that is code: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
// (n) => `…${n}…` is a sentence with a number in it. The ${…} has to stay, but it may stand where your language wants it.
// These functions go into the page as they are. They may use plural() and nothing else from outside.
// Where there is little room, a comment says so. Everything else may grow by about a third.
import { plural } from '../../shared/plural.mjs';

export default {
  // For screen readers: the name of the list of languages
  language: 'Language',

  // In the tab of the browser and in search results
  title: 'Stampede! A game about proofs',
  description:
    'Numbers storm down the road. Tap the ones that break the rule before they reach the bridge. Until 256 come at once, and only a proof can help.',

  // The first screen. The words in <span> stay together in one line, if there is room.
  intro: 'Tap the numbers that break the rule, <span>before they reach the bridge.</span>',
  play: 'Play',
  endlessRounds: 'Endless rounds',
  puzzles: 'Quiet puzzles instead',
  startPage: 'Start page',

  // Instead of the game, if JavaScript is switched off
  noScript: { why: 'This game needs JavaScript, and it’s switched off in your browser.', link: 'Go to the start page' },

  // Only for screen readers
  labels: { canvas: 'The road to the bridge, with numbered runners', otherPages: 'Other pages', pause: 'Pause' },

  // Everything the game says while it runs
  script: {
    // Two switches. They stand on the first screen too.
    sound: 'Sound',
    slower: 'Slower runners',
    // On the first screen. score: a number such as 1,250
    best: (score) => `Your best score is ${score}.`,

    // The big button under Ra. At most about 12 letters. Several sentences below say “Prove it”: use the same words there.
    prove: {
      button: 'Prove it!',
      done: 'Proved',
      // For screen readers: the button when it can be pressed, and before that
      ready: 'Prove it',
      notReady: (written, all) => `Prove it. ${written} of ${all} parts of the proof are written`,
    },

    // For screen readers: the row of planks at the top
    planks: (left, all) => `${left} of ${all} planks left`,
    // On a small label under the bridge, in the big stampede. n: how many have crossed
    across: (n) => `${n} across`,

    // The rules on the signs.
    // title: on the sign, the rule in words.
    // road: painted on the road in big letters, so as short as possible, at most about 10 letters.
    // no: why a number may not cross. yes: why it may. Ra says them, so they are whole sentences.
    // explain: on the card that explains the rule, at most about 130 letters.
    rules: {
      small: {
        title: (n) => `Smaller than ${n}`,
        road: (n) => `under ${n}`,
        no: (x, n) => `${x} isn’t smaller than ${n}.`,
        yes: (x, n) => `${x} is smaller than ${n}.`,
        explain: (n) => `x is the number on a runner. The bridge needs x to be smaller than ${n}.`,
      },
      upto: {
        title: (n) => `${n} or smaller`,
        road: (n) => `up to ${n}`,
        no: (x, n) => `${x} is bigger than ${n}.`,
        yes: (x, n) => `${x} is smaller than ${n}.`,
        // The limit itself: in the second wave, right after the rule “smaller than 10”, and in all later ones
        allowedNow: (n) => `${n} is allowed now.`,
        equal: (n) => `${n} isn’t bigger than ${n}.`,
        explain: (n) => `≤ means “smaller or equal”, so ${n} may cross too.`,
      },
      not: {
        title: (n) => `Any number except ${n}`,
        road: (n) => `not ${n}`,
        no: (n) => `${n} is the only number that may not cross.`,
        yes: (x, n) => `${x} isn’t ${n}.`,
        explain: (n) => `≢ means “is not”. Only ${n} has to stay out.`,
      },
      even: {
        title: 'Only even numbers',
        road: 'even',
        no: (x) => `${x} is odd.`,
        yes: (x) => `${x} is even.`,
        explain:
          'Even numbers end in 0, 2, 4, 6 or 8. % is the rest after dividing: 7 % 2 is 1, and 8 % 2 is 0. ≡ means “is equal to”.',
      },
      tens: {
        title: 'Only 0, 10, 20 …',
        road: '0, 10, 20 …',
        // digit: the last digit of x
        no: (x, digit) => `${x} ends in ${digit}, not in 0.`,
        yes: (x) => `${x} ends in 0.`,
        zero: '0 % 10 is 0.',
        explain:
          'These numbers end in 0. % is the rest after dividing: 25 % 10 is 5, and 30 % 10 is 0. ≡ means “is equal to”.',
      },
      between: {
        title: (a, b) => `From ${a} to ${b}`,
        road: (a, b) => `${a} to ${b}`,
        tooSmall: (x, a) => `${x} is smaller than ${a}.`,
        tooBig: (x, b) => `${x} is bigger than ${b}.`,
        yes: (x, a, b) => `${x} is from ${a} to ${b}.`,
        explain: '× between two rules means “and”. Both have to be true.',
      },
      // A list of boxes. Its places are counted from 0.
      place: {
        title: (last) => `Places 0 to ${last}`,
        road: (last) => `0 to ${last}`,
        no: (i, last) => `There’s no place ${i}, the last one is ${last}.`,
        yes: (i) => `Place ${i} is in the list.`,
        // count: how many places there are, from 3 to 7
        explain: (count, last) => {
          const inWords = { 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven' }[count];
          return `A runner has a place number, the bold one under a box. We count from 0, so the last of ${inWords} places is ${last}.`;
        },
      },
      // Two numbers on every runner, and their sum
      sum: {
        title: 'Together, 255 or less',
        road: 'up to 255',
        no: (a, b, sum) => `${a} + ${b} is ${sum}, more than 255.`,
        yes: (a, b, sum) => `${a} + ${b} is only ${sum}.`,
        explain: 'Each runner has two numbers. A u8 ends at 255, so if a + b is more, it doesn’t fit.',
      },
      // Two numbers on every runner. In the code they are called low and high.
      order: {
        title: 'The first isn’t bigger',
        road: 'low, high',
        no: (a, b) => `${a} is bigger than ${b}.`,
        yes: (a, b) => `${a} is smaller than ${b}.`,
        equal: (a) => `${a} and ${a} are equal, and that’s fine.`,
        explain: 'Each runner has two numbers, low and high. ≤ lets equal ones through.',
      },
      // Two jokes: a rule that nobody can keep, and one that everybody keeps. Ra says “after” when the wave is over.
      nobody: {
        title: 'Smaller than 0',
        road: 'under 0',
        no: (x) => `${x} isn’t smaller than 0. Nobody is.`,
        explain: 'Think before you tap. Who may cross here?',
        after: 'Nobody could cross. A rule that nobody can keep is useless, even with a perfect proof.',
      },
      everybody: {
        title: '255 or smaller',
        road: 'up to 255',
        yes: (x) => `${x} is fine. A u8 is never bigger than 255.`,
        explain: 'Think before you tap. x is a u8, so it’s from 0 to 255.',
        after: 'Everybody may cross: a u8 is never bigger than 255. That rule asked for nothing.',
      },
    },

    // Big words that fly up from a runner. One or two short words. points: a number such as 60
    pops: {
      close: (points) => `Close! +${points}`,
      saved: (points) => `Phew! +${points}`,
      // One hit has knocked over two runners, or more
      double: (points) => `Double! +${points}`,
      strike: (points) => `Strike! +${points}`,
      // A good one was tapped
      oops: 'Oops!',
      // The lazy helper, who always does only just enough, has crossed
      lazy: (points) => `Good enough! +${points}`,
      // The proof sends n bad ones home
      turnBack: (n, points) =>
        plural('en', n, { one: `${n} turns back! +${points}`, other: `${n} turn back! +${points}` }),
    },

    // What Ra says in her bubble. At most about 80 letters.
    // Where there are two ways to say the same, tap is for fingers and the mouse, and keys for the keyboard.
    say: {
      // The first two runners of the very first game are always 42 and 3, and the rule is “smaller than 10”.
      stop42: { tap: 'Stop 42! Tap it.', keys: 'Stop 42! Press ↓.' },
      let3Cross: 'Yes! Now 3. It’s smaller than 10, so let it cross.',
      keep3: 'No, let 3 cross! It’s smaller than 10.',
      lessonDone: 'Good! Every hit gives me time to write a proof. Stop the bad ones!',

      // At the start of each of the five waves
      waves: [
        'Tap everyone who breaks the rule!',
        'Hit them on the yellow strip for more points!',
        'The one you hit knocks over the bad ones behind it.',
        'Look at the last digit.',
        'Careful, some of them change lanes.',
      ],

      // The proof
      proofAsGift: 'My proof is ready! And here they come …',
      tooMany: { tap: 'Too many! Press “Prove it”.', keys: 'Too many! Press the space bar.' },
      proofReady: { tap: 'My proof is ready. Press “Prove it”!', keys: 'My proof is ready. Press the space bar!' },
      proofStillReady: {
        tap: 'My proof is still ready. Press “Prove it”!',
        keys: 'My proof is still ready. Press the space bar!',
      },
      proved: 'Proved! Only good numbers get past the new “if”. Tap them for extra points!',

      // Mistakes. number: what stands on the runner, such as 9.
      // why: a whole sentence from the rules above, such as “9 is smaller than 10.”
      sorry: (number, why) => `Sorry, ${number}! ${why}`,
      unchecked: (why) => `The bridge doesn’t check. ${why}`,
      // Somebody holds an umbrella over the number
      hidden: 'Wait! I can’t see the number yet.',

      // The lazy helper has crossed. It is slow, and its number is the last one that is allowed.
      lazy: (points) => `That slow one was allowed. ${points} points for waiting!`,
      // The list on the sign gets shorter. last: its last place now
      boxesFell: (last) => `Boxes fell off! Now the last place is ${last}.`,

      // At the end of a wave: one of these three, or didNotLook if there was a proof
      wellDone: ['Well done!', 'Nice work!', 'The bridge is still there!'],
      didNotLook: 'See? I didn’t look at a single one of them.',
      mendedPlank: 'I mended a plank for you.',
      mendedCracks: 'I fixed the cracks.',
      // After an endless round without a mistake
      mendedRound: 'No mistakes! So I mended something.',

      // The big stampede: 256 runners, and 56 of them may not cross
      allAtOnce: 'All 256 at once! Quick, tap!',
      smallerThan200: (x) => `${x} is smaller than 200!`,
      stop: (caught) => `Stop! You caught ${caught} of 56. Nobody can do this by hand. Prove it!`,
      openRoad: 'Proved! The “if” sends the bad ones home. Nobody has to watch.',
    },

    // The cards between the waves. Words in <code> are code and stay as they are.
    cards: {
      // Before a wave. The title of this card is the rule, and “over” stands above it.
      sign: {
        over: 'The bridge needs',
        // Next to two runners: one that may cross, and one that has to be tapped
        mayCross: 'May cross',
        tapIt: 'Tap it!',
        keys: 'Keys: ← ↓ → hit the first runner in a lane. Space is “Prove it”.',
        go: 'Go!',
      },
      pause: {
        title: 'Paused',
        rules:
          'Tap the runners that break the rule. You get the most points on the yellow strip. A wrong tap cracks a plank.',
        proof: 'Every hit gives Ra time to write a proof. When it’s ready, press “Prove it”.',
        keys: 'Keys: ← ↓ → hit the first runner in a lane. Space is “Prove it”, P is pause.',
        goOn: 'Go on',
        stop: 'Stop this game',
      },
      // The last plank is gone
      lost: {
        title: 'The bridge is gone',
        // why: a whole sentence from the rules above
        tappedGoodOne: (why) => `You tapped a good one. ${why}`,
        again: (wave) => `Try wave ${wave} again`,
        back: 'Back to the beginning',
        // In the endless rounds
        newBest: (round) => `New best score! You reached round ${round}.`,
        // missing: how many points were missing. points: the same number as it is written, such as 1,250
        notBest: (round, missing, points) =>
          plural('en', missing, {
            one: `You reached round ${round}. Only ${points} point more, and it’s a new best!`,
            other: `You reached round ${round}. Only ${points} points more, and it’s a new best!`,
          }),
        playAgain: 'Play again',
      },

      // The big stampede: before it, when the program doesn’t build, when it does, and after it
      big: {
        ready:
          'You’re good at this! But a u8 can be any number from 0 to 255, and now all 256 come <strong>at once</strong>.',
        start: 'Bring them on!',
      },
      fail: {
        stamp: 'This doesn’t build',
        why: '<code>cross</code> needs <code>x &lt; 200</code>, and whoever calls it has to make sure of that. <code>stampede</code> doesn’t: it takes any x. So the build stops, and a program like this never starts.',
        check: 'Check it first with “if”',
      },
      builds: {
        stamp: 'This builds',
        why: 'Inside the <code>if</code>, x is always smaller than 200. That’s the reason, and the proof needs it only once for all 256 numbers, before anybody runs.',
        open: 'Open the road!',
      },
      end: {
        title: 'All 200 made it!',
        // How the five waves went. watched: how many runners came. missed: bad ones that got through. stopped: good ones that were tapped
        missed: (watched, missed) => {
          const runners = plural('en', watched, { one: `${watched} runner`, other: `${watched} runners` });
          const badOnes = plural('en', missed, { one: `${missed} bad one`, other: `${missed} bad ones` });
          return `You watched ${runners} by hand and let ${badOnes} through.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('en', watched, { one: `${watched} runner`, other: `${watched} runners` });
          const goodOnes = plural('en', stopped, { one: `${stopped} good one`, other: `${stopped} good ones` });
          return `You watched ${runners} by hand and missed none, but you stopped ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('en', watched, { one: `${watched} runner`, other: `${watched} runners` });
          return `You watched ${runners} by hand and missed none. Great eyes!`;
        },
        // How the big stampede went. caught: how many of the 56 bad ones were hit. rest: how many the “if” sent home
        caughtAll: 'You even caught all 56 bad ones in the last round. Wow! With the “if” nobody has to.',
        caughtSome: (caught, rest) =>
          `In the last round you caught ${caught} of the 56 bad ones. The “if” sent the other ${rest} home, and nobody had to watch.`,
        caughtNone: 'In the last round the “if” sent all 56 bad ones home, and nobody had to watch.',
        // lastRound: one of the three texts above
        proof: (lastRound) =>
          `${lastRound} Ra proved it before anybody ran. The same proof would work for billions of runners.`,
        inARow: 'Most in a row',
        keepGoing: 'Keep going',
        learn: 'Learn Rattle',
      },

      // The endless rounds: two signs to choose from
      pick: {
        over: (round) => `Round ${round}`,
        title: 'Which sign do you want?',
        // Only in the first round
        faster: 'It gets faster every round. After a round without a mistake, I mend a plank.',
        normal: 'Normal points',
        double: 'Double points',
        stop: 'Stop here',
      },

      // Names of numbers on the last cards
      score: 'Score',
      bestScore: 'Your best score',
    },

    // A button that copies a short text for friends
    copy: {
      button: 'Copy my result',
      done: 'Copied',
      failed: 'Copying didn’t work',
      // number: what stands on the runner that broke the last plank
      lost: (score, round, number) =>
        `I got ${score} points and reached round ${round} in Stampede! Then ${number} got me. Can you beat me?`,
      won: (watched, missed) =>
        `I watched ${watched} runners in Stampede! and missed ${missed}. The proof watched none of them and missed none.`,
    },
  },
};
