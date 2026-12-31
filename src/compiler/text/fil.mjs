export default {
  title: 'Ang Rattle compiler',
  open: 'I-build ito nang mag-isa',
  language: 'Wika',
  home: 'Bumalik sa Rattlify',
  theme: 'Magpalit ng maliwanag o madilim na mode',
  description:
    'Tingnan kung paano binuo ng Rattlify ang Rattle compiler ng Anthropic mula sa source, ulitin ang build sa Linux at gumawa ng sarili mong munting compiler.',
  intro: 'Isinulat sa Rattle ang compiler. Kaya sino ang unang nag-compile dito?',
  subtitle:
    'Binuo namin ang compiler ng Anthropic mula sa source para suriin ang kurso. Sundan ang build mula sa mga unang tool hanggang sa dalawang magkaparehong executable.',
  download: 'Kunin ang Linux build namin',
  build: 'I-build mula sa source',
  try: 'Gumawa ng munting compiler',
  trail: 'Paano nito ibini-build ang sarili',
  stage: 'Yugto',
  stages: [
    [
      'Magsimula sa Rust',
      'Bini-build ng Cargo ang AnTT, isang proof assistant na kaya ring magpatakbo ng mga program. Nagbibigay ito ng paraan para magsimula nang wala pang executable ng Rattle.',
    ],
    [
      'Ang unang compiler',
      'Nagpapatakbo ang AnTT ng maliit na compiler na nakasulat sa AnTT. Isinasalin nito ang sariling source ng Rattle compiler sa isang mabagal na executable na walang prover.',
    ],
    [
      'Ang buong compiler',
      'Kino-compile muli ng unang executable ang source na iyon. Sa pagkakataong ito, kasama na sa resulta ang prover. Bini-build na ngayon ng Rattle ang sarili nito.',
    ],
    [
      'Bumilis',
      'Gumagawa ang buong compiler ng mas mabilis na development build. Kaya na nitong harapin ang mabibigat na optimization sa susunod na hakbang.',
    ],
    [
      'I-on ang optimization',
      'Bini-build ng development compiler ang parehong source nang may O3 optimization. Itabi ang mga byte na ito para sa huling paghahambing.',
    ],
    [
      'Ihambing ang bawat byte',
      'Inuulit ng na-optimize na compiler ang build na iyon. Sa aming pagtakbo, nagbunga ng eksaktong magkaparehong byte ang yugto 4 at 5.',
    ],
  ],
  record: 'Ang aming tala ng build',
  jobs: 'Hindi natapos ng aming apat-na-thread na GitHub runner ang build sa iisang job. Nilimitahan namin ang sabayang trabaho at nai-save ang mga natapos na hakbang sa tatlong job. Tumagal ang build nang humigit-kumulang 6 na oras at 25 minuto.',
  caution:
    'Galing sa iisang pagtakbo ang dalawang kopya. Maaaring makagawa ng ibang byte ang ibang makina. Hindi mapapatunayan ng pagsusuring ito lamang na tama ang compiler.',
  sources: ['Log ng build', 'Mga tala ng workflow', 'Mga yugto ng bootstrap', 'Mga palagay sa tiwala'],
  system: 'Ang kakailanganin mo',
  needs:
    'Gumamit ng x86-64 Linux na may AVX2. Para sa build mula sa source, maglaan ng 32 GiB na RAM at 4–6 oras sa 12 core. Magkaroon ng koneksyon sa network at espasyo para sa toolchain at mga build file.',
  tools:
    'Mag-install ng Git, GCC, rustup, Bash 4.4 o mas bago at GNU coreutils 8.31 o mas bago. Para sa halimbawa, i-install ang Bazelisk bilang bazel. Nakapirmi sa repository ang bersyon ng Bazel.',
  warning:
    'Isang research preview ang Rattle. Gumawa sa isang sandbox gamit ang mga mapagkakatiwalaang halimbawa. Ilayo ito sa production at sa hindi mapagkakatiwalaang code.',
  upstream: 'Mga tagubilin sa pag-build mula sa repository',
  install: 'Kunin ang Bazelisk',
  commands: [
    [
      'Kunin ang eksaktong source',
      'Magsimula sa bagong directory. I-clone ang buong repository para manatili sa puwesto ang mga katabing folder na antt at x86-model. Patakbuhin ang lahat ng tatlong block sa iisang Bash session.',
    ],
    [
      'Patakbuhin ang bootstrap',
      'Ini-install ng subshell ang target para sa Rust toolchain ng AnTT. Maaaring manahimik ang build nang isang oras. Hintayin itong matapos nang matagumpay. Lalabas ang compiler mo sa build/rattle.',
    ],
    [
      'Patunayan ang program at patakbuhin ito',
      'Manatili sa subfolder na rattle. Sinusuri ng Bazel ang lohika at standard library sa unang pagtakbo. Dapat mag-print pabalik ng hello ang program na cat.',
    ],
  ],
  copy: 'Kopyahin ang mga utos',
  copied: 'Nakopya',
  manual: 'Napili na ang mga utos. Gamitin ang Kopyahin ng device mo.',
  tiny: 'Gumawa ng munting compiler',
  demo: 'Subukan ang isang wikang may iisang digit lang, pagdaragdag at pagpaparami. Dito sa browser mo tumatakbo ang modelong pampagtuturong ito. Sa Linux tumatakbo ang totoong Rattle compiler.',
  expression: 'Ekspresyon',
  run: 'I-compile',
  compare: 'Subukan ang iba',
  invalid: 'Pagsalit-salitin ang digit at operator. Gumamit ng + o *, hanggang 12 digit lahat-lahat.',
  explain: [
    ['Basahin ang source', 'Hatiin ito sa mga digit at operator. Balewalain ang mga espasyo.'],
    [
      'Pangkatin ang mga term',
      'Magparami bago magdagdag. Ipinapakita ng mga panaklong kung aling operasyon ang magkasama.',
    ],
    [
      'Maglabas ng mga instruksyon',
      'Isulat ang bawat pares ng input bago ang operator nito. Inilalagay ng PUSH ang isang numero sa stack.',
    ],
    [
      'Patakbuhin ang mga instruksyon',
      'Kinukuha ng ADD o MUL ang huling dalawang numero at ibinabalik ang kabuuan o produkto nila. Ang huling numero ang sagot.',
    ],
  ],
  result: 'Resulta',
  extend:
    'Subukang palitan ang pagkakasunod-sunod ng mga operator. Aling instruksyon ang lumilipat? Para gumawa ng sarili mong bersyon, magsimula sa pagsulat ng mga numero at operator sa magkakahiwalay na card, tapos ayusin ang mga ito ayon sa pagkakasunod-sunod ng pagtakbo.',
  next: 'Tingnan ang totoong expression compiler sa Rattle',
  evidence: 'Suriin ang ebidensya',
  browse: (n) =>
    `Tuklasin ang ${n} nakatalang kaso mula sa kurso, kabilang ang mga halimbawang dapat tanggihan ng mga tool. Buksan ang isang kaso para makita ang mga input, ang inaasahang resulta at ang aktuwal na nangyari.`,
  explore: 'Buksan ang Tagasuri ng Patunay',
  report: 'Basahin ang ulat',
};
