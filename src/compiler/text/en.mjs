export default {
  title: 'The Rattle compiler',
  open: 'Build it yourself',
  language: 'Language',
  home: 'Back to Rattlify',
  theme: 'Switch light or dark mode',
  description:
    'See how Rattlify built Anthropic’s Rattle compiler from source, repeat the build on Linux and make a tiny compiler of your own.',
  intro: 'The compiler is written in Rattle. So who compiled it first?',
  subtitle:
    'We built Anthropic’s compiler from source to check the course. Follow the build from the first tools to two identical executables.',
  download: 'Get our Linux build',
  build: 'Build from source',
  try: 'Make a tiny compiler',
  trail: 'How it builds itself',
  stage: 'Stage',
  stages: [
    [
      'Start with Rust',
      'Cargo builds AnTT, a proof assistant that can also run programs. That gives us a way to start without a Rattle executable.',
    ],
    [
      'The first compiler',
      'AnTT runs a small compiler written in AnTT. It translates Rattle’s own compiler source into a slow executable without the prover.',
    ],
    [
      'The full compiler',
      'The first executable compiles that source again. This time the result includes the prover. Rattle is now building itself.',
    ],
    [
      'Pick up speed',
      'The full compiler makes a faster development build. It can handle the expensive optimizations in the next step.',
    ],
    [
      'Turn on optimization',
      'The development compiler builds the same source with O3 optimizations. Keep these bytes for the final comparison.',
    ],
    [
      'Compare every byte',
      'The optimized compiler repeats that build. In our run, stages 4 and 5 produced exactly the same bytes.',
    ],
  ],
  record: 'Our build record',
  jobs: 'Our four-thread GitHub runner couldn’t finish in one job. We limited parallel work and saved completed steps across three jobs. The build took about 6 hours and 25 minutes.',
  caution:
    'Both copies came from one run. A separate machine may produce different bytes. This check alone can’t establish that the compiler is correct.',
  sources: ['Build log', 'Workflow notes', 'Bootstrap stages', 'Trust assumptions'],
  system: 'What you’ll need',
  needs:
    'Use x86-64 Linux with AVX2. For the source build, plan for 32 GiB of RAM and 4–6 hours on 12 cores. Have network access and room for the toolchain and build files.',
  tools:
    'Install Git, GCC, rustup, Bash 4.4 or newer and GNU coreutils 8.31 or newer. For the example, install Bazelisk as bazel. The repository pins the Bazel version.',
  warning:
    'Rattle is a research preview. Work in a sandbox with trusted examples. Keep it away from production and untrusted code.',
  upstream: 'Upstream build instructions',
  install: 'Get Bazelisk',
  commands: [
    [
      'Get the exact source',
      'Start in a fresh directory. Clone the whole repository so the sibling antt and x86-model folders stay in place. Run all three blocks in the same Bash session.',
    ],
    [
      'Run the bootstrap',
      'The subshell installs the target for AnTT’s Rust toolchain. The build can be quiet for an hour. Wait for it to finish successfully. Your compiler will be in build/rattle.',
    ],
    [
      'Prove a program and run it',
      'Stay in the rattle subfolder. Bazel checks the logic and standard library on the first run. The cat program should print hello back to you.',
    ],
  ],
  copy: 'Copy commands',
  copied: 'Copied',
  manual: 'Commands selected. Use your device’s Copy action.',
  tiny: 'Make a tiny compiler',
  demo: 'Try a language with just single digits, addition and multiplication. This teaching model runs here in your browser. The real Rattle compiler runs on Linux.',
  expression: 'Expression',
  run: 'Compile',
  compare: 'Try another',
  invalid: 'Alternate a digit and an operator. Use + or *, with up to 12 digits in all.',
  explain: [
    ['Read the source', 'Split it into digits and operators. Ignore spaces.'],
    ['Group the terms', 'Multiply before adding. Parentheses show which operations belong together.'],
    ['Emit instructions', 'Write each pair of inputs before its operator. PUSH puts a number on the stack.'],
    [
      'Run the instructions',
      'ADD or MUL takes the last two numbers and puts their sum or product back. The last number is the answer.',
    ],
  ],
  result: 'Result',
  extend:
    'Try changing the order of the operators. Which instruction moves? To build your own version, start by writing the numbers and operators on separate cards, then arrange them in execution order.',
  next: 'See a real expression compiler in Rattle',
  evidence: 'Check the evidence',
  browse: (n) =>
    `Explore ${n} recorded cases from the course, including examples the tools should reject. Open a case to see the inputs, the expected result and what actually happened.`,
  explore: 'Open Proof Explorer',
  report: 'Read the report',
};
