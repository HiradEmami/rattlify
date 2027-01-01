// Mga salita sa cheat sheet ng Rattle.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cheat sheet ng Rattle',
  description:
    'Ang wikang Rattle sa isang lugar: mga pangako, marka, lohika, taktika, loop, utos, karaniwang error, at mga tandang makokopya. Ginawa para mai-print.',
  languages: 'Mga wika',

  top: {
    heading: 'Cheat sheet ng Rattle',
    intro: 'Ang lagi mong sinasangguni, nasa isang lugar lahat. Panatilihing bukas habang nagtatrabaho, o dalhin mo.',
    startPage: 'Unang pahina',
    download: 'Kunin sa PDF',
    posters: 'Poster o mouse pad',
  },

  bar: {
    find: 'Hanapin',
    parts: 'Bahagi',
    example: 'halimbawa: loop',
    showEverything: 'Ipakita lahat',
    closest: 'Walang may lahat ng salitang ito. Ito ang pinakamalapit:',
  },

  groups: { 'write-it': 'Isulat ito', 'say-it': 'Sabihin ito', 'prove-it': 'Patunayan ito', 'build-it': 'Buuin ito' },

  lesson: 'Aralin',
  lessonAbout: (part) => `Aralin: ${part}`,
  copy: 'Kopyahin',

  parts: {
    'one-function-three-files': {
      title: 'Isang function, tatlong file',
      search:
        'halimbawa example examples hello world una simple baguhan beginner simula sabay spec specs patunay proof max maximum pinakamalaki',
      notes: {
        threeFiles:
          'Ang code, ang ipinapangako mo, at ang patunay. Pinapahintulutan ng isang linyang ito ang isang taktika na subukan ang bawat layunin. Kung may manatiling bukas, patunayan mo nang mano-mano. Ganoon ang ginagawa ng opisyal na halimbawa para sa `max`, nang wala ang linyang ito.',
      },
    },

    promises: {
      title: 'Mga pangako',
      search:
        'kontrata contract contracts pangako promise clause clauses spec specs espesipikasyon garantiya kondisyon precondition postcondition suriin check',
      rows: {
        requires: {
          says: 'Sinumang tumatawag sa function ang nagpapatunay sa P.',
          search: 'precondition bago input argument kondisyon kailangan',
        },
        ensures: {
          says: 'Totoo ang Q kapag nagbalik ang function.',
          search: 'postcondition pagkatapos output return resulta balik',
        },
        ensuresWithName: { says: 'Ganoon din, pero may sariling pangalan.' },
        panicsOnlyIf: { says: 'Magpa-panic lang ito kung totoo ang P.', search: 'panic crash sira' },
        totalIf: {
          says: 'Tiyak itong magtatapos kung totoo ang P.',
          search: 'terminate termination hihinto tapos wakas',
        },
        ghost: {
          says: 'Value na mga kontrata lang ang nakakakita. Tumatawag ang pumipili.',
          search: 'variable parameter',
        },
        prove: {
          says: 'Sa loob ng katawan: patunayan ang P dito, at gamitin sa ibaba.',
          search: 'assert assertion katotohanan hakbang fact step',
        },
      },
      notes: {
        order:
          'Lahat maliban sa `prove!` ay nasa pagitan ng signature at katawan, sa anumang ayos. Puwede kang magkaroon ng maraming `requires` at `ensures`. Kung higit sa isang linya ang clause, nagsisimula ito sa ibaba ng `{` nito.',
      },
    },

    'marks-above-a-function': {
      title: 'Mga marka sa itaas ng function',
      search: 'marka mark attribute attributes annotation annotations tag',
      rows: {
        noMark: {
          code: '// walang marka',
          says: 'Maaaring mag-panic o tumakbo nang walang hanggan, pero ligtas ang memory. Hindi ito makapag-print maliban kung may `#![dialect(Rust)]` ang crate.',
        },
        neverPanics: { says: 'Hindi nagpa-panic.', search: 'panic crash ligtas safe' },
        total: {
          says: 'Hindi nagpa-panic, at nagtatapos.',
          search: 'terminate termination hihinto walang hanggan infinite forever',
        },
        unconfined: {
          says: 'Maaaring mag-print gamit ang `println!`, magbasa ng file, at lumabas.',
          search: 'print printing output input io hello sulat basa',
        },
        totalFile: { says: 'Sa itaas ng pangunahing file: lahat ng function ay total.' },
        partial: { says: 'Hindi kailangang maging total ang function na ito, kahit nasa ilalim ng `#![total]`.' },
        deriveDrop: {
          says: 'Sa isang type: puwedeng itapon ang mga value nito. Kung wala ito, kailangang ubusin ang bawat isa.',
          search: 'itapon burahin destroy free memory delete hindi nagamit unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Mga pangalan sa kontrata',
      search: 'pangalan name variable variables value values',
      rows: {
        result: {
          says: 'Ang ibinabalik ng function. Ang mga bahagi ng pares ay `result.0` at `result.1`.',
          search: 'balik return returns output resulta',
        },
        value: { says: 'Ang value mismo, kung hindi ito `&`.' },
        now: { says: 'Ang itinuturo ng isang `&`.', search: 'reference pointer hiram borrow borrowed dereference' },
        old: {
          says: 'Ang itinuturo ng `&mut` sa oras ng pagtawag.',
          search: 'luma dati bago old before previous mutable reference hiram borrow',
        },
        new: {
          says: 'Ang naroon kapag natapos ang paghiram.',
          search: 'bago pagkatapos nagbago after changed mutable reference hiram borrow',
        },
        length: {
          says: 'Gaano kahaba ang listahan, at kailanman hindi `xs.len()`. Para sa `&`, isulat ang `length xs.now`.',
          search: 'haba len size bilang dami elemento items elements vec vector array slice listahan',
        },
        specs: { says: 'Ang sarili mong `f` mula sa `specs/Lib.antt`.' },
        types: { says: 'Ang constant na `LIMIT` sa code mo.', search: 'const pirmihan' },
        quoted: {
          says: 'Parameter na may pangalang kapareho ng salita sa AnTT, gaya ng data, open, o record.',
          search: 'nakalaan reserved keyword panipi quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Ang nakikita ng kontrata',
      search: 'type types uri numero numbers integer integers palitan convert',
      rows: {
        unsigned: {
          says: 'ℕ, mga numerong mula 0 pataas. Mag-ingat: ang `3 - 5` ay 0.',
          search: 'integer integers unsigned natural bawas minus negatibo negative',
        },
        signed: {
          says: 'ℤ, may sariling mga tanda: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'integer integers int signed negatibo negative bawas minus',
        },
        bool: { says: 'Bool, na isang value. Isulat ang `result ≡ true`.', search: 'boolean totoo mali true false' },
        list: {
          says: 'Isang listahan. Para sa `&`, idagdag ang `.now`.',
          search: 'array arrays vector slice slices listahan list elemento elements',
        },
        string: {
          says: 'Listahan ng mga byte nito. Para sa `&`, idagdag ang `.now`.',
          search: 'string strings teksto karakter text characters',
        },
        pair: { says: 'Isang pares, na may `.0` at `.1`.', search: 'pares tuple tuples' },
        box: { says: 'Ang T lang.', search: 'pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Pagsasabi nito sa lohika',
      search: 'lohika logic pormula formula formulas pahayag proposition matematika math maths',
      rows: {
        equal: { says: 'Magkapareho sila.', search: 'pareho pantay katumbas same equals equality' },
        notEqual: { says: 'Hindi sila magkapareho.', search: 'magkaiba iba different unequal inequality' },
        less: {
          says: 'Mas maliit. Hindi lalampas. Para sa “hindi bababa”, baliktarin: `b ≤ a`.',
          search: 'mas maliit mas malaki hindi bababa hindi lalampas compare paghahambing pagitan numero numbers',
        },
        and: { says: 'A at B.', search: 'at pareho and both conjunction' },
        or: { says: 'A o B.', search: 'o alinman or either disjunction' },
        implies: { says: 'Kung A, kung gayon B.', search: 'kung implies implication kapag if when' },
        not: { says: 'Mali ang A.', search: 'hindi not negation' },
        forAll: {
          says: 'Totoo ang P para sa bawat numerong i.',
          search: 'bawat lahat forall for all each any elemento quantifier',
        },
        exists: {
          says: 'May numerong i kung saan totoo ang P.',
          search: 'mayroon exists exist ilan some elemento quantifier',
        },
        trueAndFalse: { says: 'Laging totoo. Kailanman hindi totoo.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, ang wika ng mga spec',
      search: 'spec specs syntax wika language',
      rows: {
        call: {
          says: 'Tinatawag ang f gamit ang x at y, nang walang kuwit.',
          search: 'tawag apply argument arguments function',
        },
        brackets: { says: 'Nasa panaklong ang mas mahahabang input.' },
        spaces: { says: 'Mahalaga ang mga puwang. Isang pangalan lang ang `a+b`.' },
        lambda: { says: 'Maliit na function na walang pangalan.', search: 'lambda walang pangalan anonymous closure' },
        cond: {
          says: 'a kung totoo ang pagsusuri, at b kung hindi.',
          search: 'kung kundi if else kondisyon condition',
        },
        compare: {
          says: 'Mas maliit, hindi lalampas, at katumbas, bilang Bool.',
          search: 'ihambing paghahambing compare comparison mas maliit numero numbers',
        },
        cons: { says: 'Listahang nagsisimula sa x.', search: 'cons ulo una buntot head first tail' },
        append: {
          says: 'Pinagdudugtong ang dalawang listahan. Bantayan ang mga puwang sa `[ x ]`.',
          search: 'dugtong dagdag append concat concatenate add push join dulo end',
        },
        elim: { says: 'Tinitingnan ang bawat kaso, parang `match`.', search: 'kaso cases pattern kung if' },
        abbrev: {
          says: 'Nagsisimula ng depinisyong magagamit ng mga kontrata at masisilip ng mga patunay.',
          search: 'depinisyon define definition function',
        },
        importInSpecs: { says: 'Mga import. Sa `.antt` file, kailangan nito kahit ang ℕ.', search: 'import' },
        importInCode: { says: 'Mga import sa `.rt` file.', search: 'import' },
        importNumbers: {
          says: 'Mga numero at mga tanda nila. Minamarkahan ng `◌` kung saan pupunta ang input.',
          search: 'import plus dagdag',
        },
        importLength: {
          says: 'Hindi mula sa `std.List`, dahil hindi iyon tugma sa kontrata.',
          search: 'import haba len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Humihingi ng patunay dito',
      searchFirst: 'patunayan patunay prove proof proofs proving',
      search: 'overflow panic panics crash integer integers numero numbers awtomatiko obligasyon layunin goal goals',
      rows: {
        arithmetic: {
          says: 'Kasya ang resulta sa type, kaya walang overflow. Ganoon din para sa `-a`.',
          search:
            'overflow underflow sobrang laki dagdag bawas multiplikasyon add plus minus subtract multiply arithmetic kabuuan sum',
        },
        division: {
          says: 'Hindi zero ang b, at kasya ang resulta ng `a / b`.',
          search: 'hati division divisor tira remainder modulo zero',
        },
        shift: { says: 'Hindi bababa sa 0 ang n, at mas maliit sa bilang ng mga bit sa a.', search: 'shift' },
        index: {
          says: 'Nasa loob ng listahan ang i.',
          search: 'index indexing labas sa hangganan out of bounds array slice vec elemento access',
        },
        range: {
          says: 'Nasa loob ang buong saklaw. Sa teksto, hindi nito hinahati sa dalawa ang isang karakter.',
          search: 'saklaw slice slices substring labas sa hangganan out of bounds bahagi part',
        },
        cast: { says: 'Kasya ang n sa bagong type.', search: 'cast palit convert conversion' },
        floats: {
          says: 'Kung `f64` o `f32` ang mga ito: hindi NaN ang resulta, na nangangahulugang “hindi numero”.',
          search: 'float floats floating decimal desimal',
        },
      },
      notes: {
        mayNotFit:
          'Baka hindi magkasya? Hilingin sa tumatawag gamit ang `requires`, suriin gamit ang `a.checked_add(b)`, magsimula ulit sa 0 gamit ang `a.wrapping_add(b)`, o gumamit ng mas malaking type. Kapag may `#![dialect(Rust)]`, walang patunay rito: ang sobrang laking kabuuan o maling index ay nagpapahinto sa program.',
      },
    },

    tactics: {
      title: 'Mga taktika',
      searchFirst: 'patunayan patunay prove proof proofs proving',
      search: 'taktika tactic lutasin solve solver awtomatiko auto layunin goal goals lemma',
      rows: {
        refl: { says: 'Magkapareho ang magkabilang panig kapag nakalkula na.', search: 'reflexivity' },
        omega: {
          says: 'Dagdag, bawas, at paghahambing. Subukan muna ito.',
          search: 'patunayan patunay prove proof aritmetika arithmetic linear numero numbers inequality',
        },
        grind: { says: 'Aritmetikang may halong equation at mga kaso. Subukan ito sunod.' },
        grindQf: {
          says: 'Code na may mga sanga. Mas mabilis kaysa `grind`, pero bigyan ng mga input ang lemma: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Pinapalitan ang isang panig ng equation ng kabila.',
          search: 'palitan rewrite replace substitute',
        },
        simp: {
          says: 'Pinapalitan gamit ang a at b, nang paulit-ulit, hanggang wala nang magbago.',
          search: 'pasimplehin simplify rewrite',
        },
        omegaWithFacts: { says: 'Ang parehong `omega`, gamit ang a at b bilang dagdag na katotohanan.' },
        hole: {
          says: 'Isang hole. Ipinapakita ng build kung ano ang kulang doon.',
          search: 'hole holes puwang butas kulang stuck natigil',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Isang loop at invariant nito',
      search:
        'loop loops invariant invariants for while ulit repeat iterate iteration iterator patunay proof prove proving panukat measure hihinto terminate terminates termination tapos dulo bilang counter counting',
      captions: {
        specs: 'specs/Lib.antt, pagkatapos ng mga import nito',
        measure: 'Isang while loop na dapat magtapos',
      },
      notes: {
        inWords:
          'Sa mga salita: ang bilang hanggang ngayon, dagdag ang bilang sa natitira ng listahan, ay ang buong bilang, at hindi kailanman lumalaki ang `count` kaysa sa haba ng listahan.',
        names:
          'Ilagay ang pangalan ng crate mo sa puwesto ng `spikes`. Ipinapangalan ang `for` loop sa variable nito, kaya ang `x` ay nagbibigay ng `loop-x`, at ang `x-iterator` ay ang natitira sa listahan.',
        measure:
          'Pumupunta ito sa parehong `record { … }`, kasunod ng invariant ng loop. Isa itong numerong lumiliit. Ipinapangalan ang loop sa unang variable sa kondisyon nito. Sa linyang ito, ang isang `&` ay `now.items` lang, hindi `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Isang type na may tuntunin',
      search:
        'struct structs class object enum data field fields invariant invariants modelo model sariling type types',
      notes: {
        rule: 'Sinumang gumagawa o nagbabago ng `Even` ang nagpapatunay sa tuntunin. Magagamit ito ng lahat. Sinasabi ng modelo na numero lang ang nakikita ng mga kontrata.',
      },
    },

    'files-of-a-project': {
      title: 'Mga file ng proyekto',
      searchFirst: 'saan ilagay where put',
      search:
        'file folder folders proyekto project projects install pag-install setup set up simula start create bago new configure download bersyon version dependency dependencies library crate bazel istruktura structure',
      rows: {
        main: { says: 'Ang program, kasama ang mga kontrata nito. Ang library ay may `src/lib.rt`.' },
        specs: { says: 'Mga depinisyong ginagamit ng mga kontrata.' },
        proofs: { says: 'Mga patunay.' },
        invariants: { says: 'Ano ang totoo sa bawat loop.' },
        build: { says: 'Ang pangalan ng crate, at ang kailangan nito. Gumagamit ang library ng `rattle_library`.' },
        module: { says: 'Saan mahahanap ang Rattle. Isa para sa buong proyekto, sa pinakaitaas na folder.' },
        bazelVersion: { says: 'Ang tamang bersyon ng Bazel. Kopyahin ito mula sa folder ng Rattle.' },
      },
    },

    commands: {
      title: 'Mga utos',
      search:
        'utos command patakbuhin run running build compile compiling compiler test tests testing suriin check checking terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'Habang nagtatrabaho ka. Ipinapakita nito ang mga layuning bukas pa.' },
        devOnly: { says: 'Tanging mga function lang na nagsisimula sa PREFIX ang pangalan.' },
        devTests: { says: 'Mabilisang tingin sa mga `#[test]` function mo. Hindi ito ang totoong pagsusuri.' },
        build: { says: 'Ang totoong pagsusuri. Hindi binibilang ang mga `.dev` na utos.' },
        run: { says: 'Ang totoong pagsusuri, at pagkatapos ay pinapatakbo ang program.' },
        test: {
          says: 'Pinapatakbo ang mga `#[test]` function mo. Ang TEST ay pangalan ng `rattle_test` rule sa BUILD.bazel.',
        },
        unproved: {
          says: 'Nilalaktawan lahat ng patunay, kaya walang anumang garantiya. Kailangan nito ng iba pang opsyon, na nasa README ng Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Kapag hindi ito gumana',
      search:
        'error errors mensahe message messages bigo fail fails failed failing ayusin fix fixing problema problem problems sira broken mali wrong tulong help natigil stuck debug debugging bug babala warning build',
      rows: {
        staysOpen: {
          says: 'Mukhang madali ang layunin pero nananatiling bukas: isulat ang `abbrev pub f`, para masilip ito ng mga patunay.',
        },
        notAField: { says: 'Iba ang pangalan ng loop. Ipinapakita ito sa mga naka-print na layunin.' },
        mixedNumbers: { says: 'Nahalo ang mga signed at unsigned na numero. Gamitin ang `<ℤ`, `+ℤ`, at `pos 5`.' },
        boolAsType: { says: 'Isulat ang `b ≡ true` at hindi lang `b`.' },
        lost: { says: 'Idagdag ang `#[derive(Drop)]` sa type, o `T: Drop`.' },
        unconfined: {
          says: 'Nagpi-print ka ng isang bagay. Idagdag ang marka, at itago ang mga pangako sa ibang function.',
        },
        omegaFails: {
          says: 'May kulang na katotohanan, o higit pa ito sa aritmetika. Basahin ang mga value na ipini-print nito, o subukan ang `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Hindi mahanap ang pangalan? Kadalasan kulang ang import. May layunin tungkol sa listahan na bukas pa rin pagkatapos ng push? Isulat ang mga linyang ito sa halip na ang may `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Bago sabihing tapos na',
      search:
        'checklist suriin check tapos finish finished handa ready review done mahina weak maganda kalidad quality kumpleto complete',
      checklist: [
        'May pangako ang bawat uri ng resulta.',
        'Inilalarawan ang lahat ng nagbabago, pati ang nananatiling pareho.',
        'Walang `requires` na imposible.',
        'May `#[total]` ito, kung kailangan nitong magtapos.',
        'Kapag sinira mo nang sadya ang code, nabibigo ang build.',
        'Nagtatapos ang `bazel build` nang may exit status 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Mga tandang makokopya',
      search:
        'tanda simbolo sign symbol symbols karakter character characters unicode mag-type typing keyboard espesyal kopya copy paste palaso arrow greek',
      signs: {
        equals: 'katumbas',
        notEqual: 'di pantay',
        atMost: 'hanggang',
        arrow: 'kung, sa',
        and: 'at',
        or: 'o',
        not: 'hindi',
        lambda: 'lambda',
        cons: 'sa unahan',
        mapsTo: 'nagbibigay',
        always: 'lagi',
        never: 'kailanman',
        nat: 'nat',
        int: 'int',
        input: 'input',
        instance: 'instance',
        name: 'pangalan',
        level: 'antas',
        chain: 'kadena',
      },
    },
  },

  end: {
    unofficial:
      'Hindi opisyal ang site na ito. Hindi ito ginawa o sinuri ng Anthropic. Bagong-bago pa ang Rattle, at nagbabago pa rin ang syntax ng kontrata nito.',
    license: (repository, license) =>
      `Galing sa <a href="${repository}">opisyal na repository</a> ang mas mahahabang piraso ng code. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Pumunta sa unang pahina',
  },

  paper: {
    intro: 'Ang lagi mong sinasangguni, nasa isang lugar lahat.',
    moreFiles: 'Iba pang file ng proyekto',
    howToCopy: 'Para kumopya ng code, gamitin ang mga button na Kopyahin sa web page.',
    unofficial: 'Hindi opisyal: hindi ginawa o sinuri ng Anthropic ang papel na ito.',
    madeOn: (date) =>
      `Ginawa noong ${date}. Bagong-bago pa ang Rattle, at nagbabago pa rin ang syntax ng kontrata nito.`,
  },

  script: {
    found: (n) => plural('fil', n, { one: `${n} bahagi`, other: `${n} bahagi, pinakamalapit muna` }),
    foundAloud: (n) => plural('fil', n, { one: `Nahanap sa ${n} bahagi.`, other: `Nahanap sa ${n} bahagi.` }),
    closestAloud: (n) =>
      plural('fil', n, {
        one: `Walang may lahat ng salitang ito. Ito ang pinakamalapit: ${n} bahagi.`,
        other: `Walang may lahat ng salitang ito. Ito ang pinakamalapit: ${n} bahagi.`,
      }),
    nothing: (asked) =>
      `Walang nahanap dito tungkol sa “${asked}”. Subukan ang isang salita, gaya ng loop, o pumili ng bahagi sa listahan.`,
    copied: 'Nakopya',
    selectIt: 'Piliin ito para kopyahin',
    copiedSign: (sign) => `Nakopya ang ${sign}`,
    cannotCopy: 'Hindi pinapayagan ng browser na ito ang pahina na kumopya. Piliin na lang ang teksto.',
  },

  search: {
    small:
      'ang mga ng sa na ay at ko mo ka ikaw ako kami tayo namin natin sila niya nila ito iyan iyon dito diyan doon paano ano alin sino bakit ba po puwede maaari dapat kaya mag nag pag a an the is are how do what',
    soft: '? para kung o kasama mula gamit kailan saan kailangan gusto gawin isulat gumawa sabihin ipakita ilagay marami hindi wala bagay tungkol halimbawa rattle paraan',
    optional: 'hindi',
    failing: {
      lists: [
        [
          'hindi',
          'di',
          'ayaw',
          'walang',
          'hindi ko',
          'hindi ito',
          'ayaw nito',
          'bakit hindi',
          'hindi pa',
          'not',
          "doesn't",
          "don't",
          "won't",
          "can't",
        ],
        [
          'gumagana',
          'gumana',
          'ma-build',
          'mabuo',
          'nabubuo',
          'ma-compile',
          'pumasa',
          'pumapasa',
          'tumatakbo',
          'tumakbo',
          'work',
          'compile',
          'build',
          'run',
        ],
      ],
      means: 'fail',
    },
    endings: 'ng g an han in hin s es ed ing',
    stem: 4,
  },
};
