export default {
  title: 'Detektib Rattle',
  description: 'Tatlong teorya ang tugma sa eksena. Magpatakbo ng mga test para patunayan kung aling bug ang may sala.',
  play: 'Imbestigahan',
  cases: 'Mga kaso',
  input: 'Input',
  expected: 'Inaasahan',
  observed: 'Resulta',
  choose: 'Pumili ng test',
  run: 'Patakbuhin ang test',
  theories: 'Mga teorya mo',
  forecast: 'Mga hula para sa',
  submit: 'Isara ang kaso',
  next: 'Susunod na kaso',
  script: {
    tests: 'Mga test',
    misses: 'Maling hinala',
    logged: 'Nasubukan na',
    open: 'Higit sa isang teorya pa rin ang tugma. Subukan ang input kung saan magkaiba ang mga hula nila.',
    conflict: 'Pinapawalang-bisa ng test na ito ang teorya mo.',
    predicted: 'Hinulaan',
    solvedTitle: 'Sarado ang kaso!',
    finished: 'Nalutas lahat ng anim na kaso!',
    unknown: 'Hindi kilalang kaso. Ito ang una.',
    files: {
      bell: {
        name: 'Ang tahimik na kampana',
        story:
          'Dapat tumunog ang kampana ng tren kapag may 4 o higit pang pasahero. Nanatili itong tahimik. Ang tunog ay 1 at ang katahimikan ay 0.',
        theories: [
          'Naghihintay ito ng hindi bababa sa 6 na pasahero.',
          'Kailangan nito ng mahigit sa 4 na pasahero.',
          'Tumutunog lang ito para sa eksaktong 5 pasahero.',
        ],
        hint: 'Subukan ang 5 pasahero, pagkatapos ay mas malaking grupo.',
        fix: 'Nilaktawan ng kampana ang hangganan. Isama ang 4 sa pagsusuri.',
      },
      gold: {
        name: 'Ang nawawalang ginto',
        story: 'Dapat iulat ng timbangan ang pinakamabigat sa tatlong piraso ng ginto. Mas magaan ang iniulat nito.',
        theories: [
          'Ang unang dalawang piraso lang ang inihahambing nito.',
          'Lagi nitong pinipili ang una.',
          'Lagi nitong pinipili ang pangalawa.',
        ],
        hint: 'Gawing mas mabigat muna ang unang piraso, pagkatapos ay ang pangalawa.',
        fix: 'Hindi kailanman nasama sa paghahambing ang ikatlong piraso. Ihambing ito sa mas mabigat sa unang dalawa.',
      },
      fare: {
        name: 'Kulang ng isang barya',
        story:
          'Dapat i-round down ang average ng dalawang pamasahe sa buong bilang ng barya. May nawawalang isang barya.',
        theories: [
          'Kinukuha nito ang pinakamalaking even na numero na hindi lalampas sa average.',
          'Kung odd ang kahit isa sa dalawang pamasahe, ibinabawas nito ang isang barya sa average na ni-round down.',
          'Hinahati nito sa dalawa ang bawat pamasahe nang hiwalay at inaalis ang butal sa bawat isa.',
        ],
        hint: 'Ihambing ang dalawang odd na pamasahe sa isang pares na isa lang ang odd.',
        fix: 'Ang dalawang tinanggal na kalahati ay bumubuo ng isang buong barya. Itabi ang mga sobra hanggang sa dulo.',
      },
      flood: {
        name: 'Alarma sa baha',
        story: 'Binibilang ng alarma ang mga sukat na mahigit sa 5. Masyadong mataas ang bilang.',
        theories: [
          'Binibilang nito ang bawat sukat.',
          'Nagsisimula itong magbilang sa 1.',
          'Binibilang din nito ang mga sukat na katumbas ng 5.',
        ],
        hint: 'Subukan ang dalawang sukat na 5. Pagkatapos ay magsama ng sukat na mas mababa sa 5.',
        fix: 'Nakasama sa bilang ang sukat na 5. Mas malalaking sukat lang ang dapat isama.',
      },
      seat: {
        name: 'Tiket 7',
        story:
          'Kailangan ng inspektor ang unang puwesto na may tiket 7. Nagsisimula ang puwesto sa 0. Masyadong malayo ang itinuro ng scanner.',
        theories: [
          'Iniuulat nito ang huling tugma.',
          'Nagbibilang ito ng puwesto mula 1.',
          'Lagi nitong iniuulat ang pinakahuling puwesto.',
        ],
        hint: 'Maghanap ng dalawang tiket 7 na sinusundan ng ibang tiket.',
        fix: 'Natabunan ng mas huling tugma ang una. Huminto agad kapag nakita ang unang 7.',
      },
      swap: {
        name: 'Kambal na bag',
        story:
          'Dapat magpalitan ng karga ang dalawang bag sa magkabilang gilid ng siyahan. Pero pareho ang naging bigat nila.',
        theories: [
          'Pareho nilang nakukuha ang mas mabigat na karga.',
          'Pareho nilang nakukuha ang orihinal na karga ng pangalawang bag.',
          'Pareho silang laging nakakakuha ng 7.',
        ],
        hint: 'Subukan ang mas mabigat na unang bag. Pagkatapos ay subukan ang pangalawang bag na mas magaan sa 7.',
        fix: 'Natabunan ang unang karga. I-save muna ang parehong orihinal na value bago sila pagpalitin.',
      },
    },
  },
};
