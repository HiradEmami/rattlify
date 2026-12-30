// ข้อความทั้งหมดของแผ่นสรุปย่อ Rattle
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'แผ่นสรุปย่อ Rattle',
  description:
    'ภาษา Rattle ครบในที่เดียว: คำสัญญา เครื่องหมายกำกับ ตรรกศาสตร์ กลยุทธ์พิสูจน์ ลูป คำสั่ง ข้อผิดพลาดที่พบบ่อย และสัญลักษณ์สำหรับคัดลอก พร้อมพิมพ์',
  languages: 'ภาษา',

  top: {
    heading: 'แผ่นสรุปย่อ Rattle',
    intro: 'สิ่งที่คุณต้องเปิดดูซ้ำบ่อยๆ รวมไว้ในที่เดียว เปิดค้างไว้ตอนทำงาน หรือพกติดตัวไปได้',
    startPage: 'หน้าเริ่มต้น',
    download: 'ดาวน์โหลด PDF',
    posters: 'โปสเตอร์หรือแผ่นรองเมาส์',
  },

  bar: {
    find: 'ค้นหา',
    parts: 'หัวข้อ',
    example: 'เช่น: ลูป',
    showEverything: 'แสดงทั้งหมด',
    closest: 'ไม่มีหัวข้อที่มีคำเหล่านี้ครบทุกคำ นี่คือหัวข้อที่ใกล้เคียงที่สุด:',
  },

  groups: { 'write-it': 'เขียนโค้ด', 'say-it': 'เขียนสเปก', 'prove-it': 'พิสูจน์', 'build-it': 'บิลด์และรัน' },

  lesson: 'บทเรียน',
  lessonAbout: (part) => `บทเรียน: ${part}`,
  copy: 'คัดลอก',

  parts: {
    'one-function-three-files': {
      title: 'หนึ่งฟังก์ชัน สามไฟล์',
      search:
        'ตัวอย่าง เริ่มต้น พื้นฐาน แรก ง่าย มือใหม่ สเปก บทพิสูจน์ ฟังก์ชัน สามไฟล์ example hello world beginner basic spec proof max',
      notes: {
        threeFiles:
          'โค้ด คำสัญญา และบทพิสูจน์ บรรทัดเดียวนี้ให้กลยุทธ์พิสูจน์ลองปิดทุกเป้าหมาย หากมีเป้าหมายไหนยังเปิดอยู่ ค่อยพิสูจน์ด้วยมือ ตัวอย่างทางการทำแบบนั้นกับ `max` โดยไม่ใช้บรรทัดนี้',
      },
    },

    promises: {
      title: 'คำสัญญา',
      search:
        'สัญญา คำสัญญา ข้อสัญญา เงื่อนไข สเปก ข้อกำหนด รับประกัน เงื่อนไขก่อน เงื่อนไขหลัง contract promise clause spec precondition postcondition',
      rows: {
        requires: {
          says: 'ผู้เรียกใช้ฟังก์ชันต้องพิสูจน์ P',
          search: 'ก่อนเรียก อินพุต พารามิเตอร์ เงื่อนไขก่อน precondition input argument',
        },
        ensures: {
          says: 'Q เป็นจริงเมื่อฟังก์ชันคืนค่า',
          search: 'หลังเรียก ผลลัพธ์ เอาต์พุต คืนค่า เงื่อนไขหลัง postcondition output return result',
        },
        ensuresWithName: { says: 'เหมือนกัน แต่ตั้งชื่อให้ตัวเอง' },
        panicsOnlyIf: { says: 'จะแพนิกได้ก็ต่อเมื่อ P เป็นจริงเท่านั้น', search: 'แพนิก แครช พัง panic crash' },
        totalIf: { says: 'จบการทำงานแน่นอนถ้า P เป็นจริง', search: 'จบ หยุด ไม่ค้าง ไม่วนไม่รู้จบ terminate halt finish' },
        ghost: { says: 'ค่าที่มีเพียงสัญญามองเห็น ผู้เรียกเป็นคนเลือกค่านี้', search: 'ตัวแปร พารามิเตอร์ เงา ghost variable parameter' },
        prove: { says: 'ในตัวฟังก์ชัน: พิสูจน์ P ตรงนี้ แล้วเอาไปใช้ต่อด้านล่าง', search: 'ยืนยัน ข้อเท็จจริง ขั้นตอน assert fact step' },
      },
      notes: {
        order:
          'ทุกตัวเว้น `prove!` วางไว้ระหว่างซิกเนเจอร์กับตัวฟังก์ชันในลำดับใดก็ได้ มี `requires` และ `ensures` หลายอันได้ ถ้าข้อสัญญายาวเกินหนึ่งบรรทัด ให้เริ่มใต้ `{`',
      },
    },

    'marks-above-a-function': {
      title: 'เครื่องหมายกำกับเหนือฟังก์ชัน',
      search: 'เครื่องหมายกำกับ แอตทริบิวต์ ป้าย กำกับ เหนือฟังก์ชัน mark attribute annotation tag',
      rows: {
        noMark: {
          code: '// ไม่มีเครื่องหมายกำกับ',
          says: 'อาจแพนิกหรือรันไม่รู้จบได้ แต่หน่วยความจำปลอดภัย พิมพ์ออกจอไม่ได้ เว้นแต่เครตจะมี `#![dialect(Rust)]`',
        },
        neverPanics: { says: 'ไม่แพนิกแน่นอน', search: 'แพนิก แครช ปลอดภัย panic crash safe' },
        total: { says: 'ไม่แพนิก และจบการทำงานเสมอ', search: 'จบ หยุด โททัล ไม่รู้จบ terminate halt infinite' },
        unconfined: {
          says: 'ใช้ `println!` พิมพ์ออกจอ อ่านไฟล์ และสั่งออกโปรแกรมได้',
          search: 'พิมพ์ แสดงผล อ่านไฟล์ อินพุต เอาต์พุต print output input io',
        },
        totalFile: { says: 'ไว้บนสุดของไฟล์หลัก: ทุกฟังก์ชันเป็นแบบจบการทำงานเสมอ' },
        partial: { says: 'ฟังก์ชันนี้ไม่จำเป็นต้องจบเสมอ แม้จะอยู่ใต้ `#![total]`' },
        deriveDrop: {
          says: 'ใส่บนชนิดข้อมูล: ทิ้งค่าของมันได้ ถ้าไม่ใส่ ต้องใช้ทุกค่าให้หมด',
          search: 'ทำลาย ทิ้ง คืนหน่วยความจำ ลบ ไม่ได้ใช้ destroy free memory delete drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'ชื่อต่างๆ ในสัญญา',
      search: 'ชื่อ ตัวแปร ค่า อ้างอิง name variable value reference',
      rows: {
        result: {
          says: 'ค่าที่ฟังก์ชันคืน ส่วนประกอบของคู่อันดับคือ `result.0` และ `result.1`',
          search: 'ผลลัพธ์ คืนค่า เอาต์พุต return output',
        },
        value: { says: 'ตัวค่าเอง ถ้าไม่ใช่ `&`' },
        now: { says: 'ค่าที่ `&` ชี้อยู่', search: 'อ้างอิง พอยน์เตอร์ ยืม reference pointer borrow dereference' },
        old: {
          says: 'ค่าที่ `&mut` ชี้อยู่ตอนเริ่มเรียกฟังก์ชัน',
          search: 'เก่า ก่อน ก่อนหน้า เดิม แก้ไขได้ ยืม old before mutable reference borrow',
        },
        new: { says: 'ค่าที่อยู่ตรงนั้นเมื่อสิ้นสุดการยืม', search: 'ใหม่ หลัง เปลี่ยนแล้ว แก้ไขได้ ยืม after changed mutable borrow' },
        length: {
          says: 'ความยาวของลิสต์ ห้ามใช้ `xs.len()` สำหรับ `&` ให้เขียน `length xs.now`',
          search: 'ความยาว ขนาด จำนวน สมาชิก ลิสต์ อาร์เรย์ เวกเตอร์ สไลซ์ len size count vec array slice',
        },
        specs: { says: 'ฟังก์ชัน `f` ของคุณเองจาก `specs/Lib.antt`' },
        types: { says: 'ค่าคงที่ `LIMIT` ในโค้ดของคุณ', search: 'ค่าคงที่ const' },
        quoted: {
          says: 'พารามิเตอร์ที่ชื่อซ้ำกับคำสงวนของ AnTT เช่น data, open หรือ record',
          search: 'คำสงวน อัญประกาศ reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'สิ่งที่สัญญามองเห็น',
      search: 'ชนิดข้อมูล ประเภท ตัวเลข จำนวนเต็ม แปลง type number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ จำนวนตั้งแต่ 0 ขึ้นไป ระวัง: `3 - 5` ได้ 0',
          search: 'จำนวนเต็ม ไม่ติดลบ จำนวนนับ ลบ ติดลบ integer unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ มีเครื่องหมายของตัวเอง: `x <ℤ pos 100`, `x +ℤ pos 1`',
          search: 'จำนวนเต็ม มีเครื่องหมาย ติดลบ ลบ integer int signed negative minus',
        },
        bool: { says: 'Bool ซึ่งเป็นค่าอย่างหนึ่ง ให้เขียน `result ≡ true`', search: 'บูลีน จริง เท็จ boolean true false' },
        list: {
          says: 'ลิสต์ สำหรับ `&` ให้เติม `.now`',
          search: 'ลิสต์ อาร์เรย์ เวกเตอร์ สไลซ์ สมาชิก array vector slice list element',
        },
        string: { says: 'ลิสต์ของไบต์ สำหรับ `&` ให้เติม `.now`', search: 'สตริง ข้อความ ตัวอักษร string text character' },
        pair: { says: 'คู่อันดับ เข้าถึงด้วย `.0` และ `.1`', search: 'คู่ ทูเพิล tuple pair' },
        box: { says: 'มองเห็นแค่ T ตรงๆ', search: 'พอยน์เตอร์ ฮีป กล่อง pointer heap box' },
      },
    },

    'saying-it-in-logic': {
      title: 'เขียนด้วยภาษาตรรกศาสตร์',
      search: 'ตรรกศาสตร์ สูตร ประพจน์ คณิตศาสตร์ logic formula proposition math',
      rows: {
        equal: { says: 'ทั้งสองค่าเท่ากัน', search: 'เท่ากับ เท่ากัน เหมือนกัน same equals equality' },
        notEqual: { says: 'ทั้งสองค่าไม่เท่ากัน', search: 'ไม่เท่ากับ ต่างกัน different unequal' },
        less: {
          says: 'น้อยกว่า ไม่เกิน สำหรับ “อย่างน้อย” ให้กลับข้างเป็น `b ≤ a`',
          search: 'น้อยกว่า มากกว่า ไม่เกิน อย่างน้อย เปรียบเทียบ ระหว่าง ตัวเลข smaller greater bigger compare number',
        },
        and: { says: 'A และ B', search: 'และ ทั้งคู่ and both conjunction' },
        or: { says: 'A หรือ B', search: 'หรือ อย่างใดอย่างหนึ่ง or either disjunction' },
        implies: { says: 'ถ้า A แล้ว B', search: 'ถ้า แล้ว นัยยะ if implies when' },
        not: { says: 'A เป็นเท็จ', search: 'ไม่ นิเสธ not negation' },
        forAll: {
          says: 'P เป็นจริงสำหรับทุกจำนวน i',
          search: 'ทุก ทุกตัว สำหรับทุก ตัวบ่งปริมาณ forall all each every quantifier',
        },
        exists: {
          says: 'มีจำนวน i อย่างน้อยหนึ่งตัวที่ทำให้ P เป็นจริง',
          search: 'มี บางตัว อย่างน้อยหนึ่ง ตัวบ่งปริมาณ exists exist some quantifier',
        },
        trueAndFalse: { says: 'เป็นจริงเสมอ ไม่มีวันเป็นจริง' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT ภาษาสำหรับเขียนสเปก',
      search: 'สเปก ไวยากรณ์ ภาษา antt spec syntax language',
      rows: {
        call: { says: 'เรียก f ด้วย x และ y โดยไม่มีลูกน้ำ', search: 'เรียกใช้ อาร์กิวเมนต์ ฟังก์ชัน apply argument function' },
        brackets: { says: 'อินพุตที่ยาวกว่าหนึ่งคำต้องใส่วงเล็บ' },
        spaces: { says: 'ช่องว่างมีความหมาย `a+b` นับเป็นชื่อเดียว' },
        lambda: { says: 'ฟังก์ชันสั้นๆ แบบไม่ตั้งชื่อ', search: 'แลมบ์ดา ฟังก์ชันนิรนาม โคลเชอร์ lambda anonymous closure' },
        cond: { says: 'คืนค่า a ถ้าเงื่อนไขเป็นจริง และ b ถ้าไม่ใช่', search: 'ถ้า ไม่งั้น เงื่อนไข if else condition' },
        compare: {
          says: 'น้อยกว่า ไม่เกิน และเท่ากับ โดยคืนค่าเป็น Bool',
          search: 'เปรียบเทียบ น้อยกว่า ตัวเลข compare comparison smaller number',
        },
        cons: { says: 'ลิสต์ที่เริ่มต้นด้วย x', search: 'หัว หาง ต่อหน้า cons head first tail' },
        append: {
          says: 'ต่อลิสต์สองอันเข้าด้วยกัน ระวังช่องว่างใน `[ x ]`',
          search: 'ต่อ เชื่อม เพิ่ม ท้าย append concat add push join',
        },
        elim: { says: 'แยกดูแต่ละกรณี คล้าย `match`', search: 'กรณี แพตเทิร์น แยกเคส cases pattern if' },
        abbrev: {
          says: 'เริ่มนิยามที่สัญญาใช้ได้และบทพิสูจน์เปิดดูข้างในได้',
          search: 'นิยาม ประกาศ ฟังก์ชัน define definition function',
        },
        importInSpecs: { says: 'การอิมพอร์ต ในไฟล์ `.antt` แม้แต่ ℕ ก็ต้องอิมพอร์ต', search: 'อิมพอร์ต นำเข้า import' },
        importInCode: { says: 'การอิมพอร์ตในไฟล์ `.rt`', search: 'อิมพอร์ต นำเข้า import' },
        importNumbers: { says: 'ตัวเลขและเครื่องหมาย `◌` บอกตำแหน่งของอินพุต', search: 'อิมพอร์ต บวก import plus' },
        importLength: {
          says: 'อย่าใช้จาก `std.List` เพราะตัวนั้นใช้กับสัญญาไม่ได้',
          search: 'อิมพอร์ต ความยาว ขนาด import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'จุดที่ Rattle ขอให้พิสูจน์',
      searchFirst: 'พิสูจน์ บทพิสูจน์ prove proof',
      search: 'ค่าล้น แพนิก แครช จำนวนเต็ม ตัวเลข อัตโนมัติ เป้าหมาย ภาระพิสูจน์ overflow panic crash integer number goal',
      rows: {
        arithmetic: {
          says: 'ผลลัพธ์อยู่ในขอบเขตของชนิดข้อมูล ไม่มีค่าล้น เช่นเดียวกับ `-a`',
          search:
            'ค่าล้น เกินขอบเขต บวก ลบ คูณ เลขคณิต ผลรวม overflow underflow add plus minus subtract multiply arithmetic',
        },
        division: {
          says: 'b ไม่เป็นศูนย์ และผลของ `a / b` อยู่ในขอบเขต',
          search: 'หาร ตัวหาร เศษ ศูนย์ divide division remainder modulo zero',
        },
        shift: { says: 'n อย่างน้อย 0 และน้อยกว่าจำนวนบิตของ a', search: 'เลื่อนบิต ชิฟต์ shift' },
        index: {
          says: 'i อยู่ในขอบเขตของลิสต์',
          search: 'ดัชนี อินเด็กซ์ เกินขอบเขต อาร์เรย์ สไลซ์ เวกเตอร์ สมาชิก index out of bounds array slice vec',
        },
        range: {
          says: 'ทั้งช่วงอยู่ในขอบเขต ในข้อความต้องไม่ตัดกลางตัวอักษร',
          search: 'ช่วง สไลซ์ ข้อความย่อย เกินขอบเขต slice substring out of bounds',
        },
        cast: { says: 'n อยู่ในขอบเขตของชนิดข้อมูลใหม่', search: 'แปลงชนิด แคสต์ cast convert conversion' },
        floats: {
          says: 'ถ้าเป็น `f64` หรือ `f32`: ผลลัพธ์ต้องไม่ใช่ NaN (ไม่ใช่ตัวเลข)',
          search: 'ทศนิยม โฟลต float floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'อาจเกินขอบเขตใช่ไหม? ขอเงื่อนไขจากผู้เรียกด้วย `requires` ตรวจด้วย `a.checked_add(b)` วนกลับไปเริ่มที่ 0 ด้วย `a.wrapping_add(b)` หรือใช้ชนิดที่ใหญ่ขึ้น หากใช้ `#![dialect(Rust)]` จะไม่มีการพิสูจน์ตรงนี้: ผลบวกที่ล้นหรือดัชนีผิดจะหยุดโปรแกรมตอนรัน',
      },
    },

    tactics: {
      title: 'กลยุทธ์พิสูจน์',
      searchFirst: 'พิสูจน์ บทพิสูจน์ prove proof',
      search: 'กลยุทธ์ แทคติก ตัวแก้ อัตโนมัติ เป้าหมาย บทตั้ง tactic solve solver auto goal lemma',
      rows: {
        refl: { says: 'ทั้งสองข้างเหมือนกันเมื่อคำนวณออกแล้ว', search: 'สะท้อน เท่ากันตรงตัว reflexivity' },
        omega: {
          says: 'บวก ลบ และการเปรียบเทียบ ลองใช้ตัวนี้ก่อน',
          search: 'พิสูจน์ เลขคณิต เชิงเส้น ตัวเลข อสมการ prove arithmetic linear number inequality',
        },
        grind: { says: 'เลขคณิตผสมกับสมการและการแยกกรณี ลองใช้เป็นตัวถัดไป' },
        grindQf: { says: 'โค้ดที่มีทางแยก ทำงานเร็วกว่า `grind` แต่ต้องส่งอินพุตให้บทตั้งด้วย: `grind_qf (lemma x)`' },
        rewrite: { says: 'แทนที่ข้างหนึ่งของสมการด้วยอีกข้างหนึ่ง', search: 'เขียนใหม่ แทนที่ rewrite replace substitute' },
        simp: { says: 'แทนที่ด้วย a และ b ซ้ำไปเรื่อยๆ จนไม่มีอะไรเปลี่ยนแปลง', search: 'ทำให้ง่าย ลดรูป simplify rewrite' },
        omegaWithFacts: { says: '`omega` ตัวเดิม โดยเพิ่ม a และ b เป็นข้อเท็จจริงเสริม' },
        hole: { says: 'ช่องว่าง การบิลด์จะพิมพ์สิ่งที่ยังขาดอยู่ตรงนั้นออกมา', search: 'ช่องว่าง ขาด ติดค้าง hole missing stuck' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'ลูปและเงื่อนไขคงตัว',
      search:
        'ลูป วนซ้ำ เงื่อนไขคงตัว อินแวเรียนต์ ตัววัด จบ การนับ พิสูจน์ loop invariant for while repeat iterate measure terminate counter',
      captions: { specs: 'specs/Lib.antt หลังส่วนอิมพอร์ต', measure: 'ลูป while ที่ต้องจบการทำงาน' },
      notes: {
        inWords:
          'อธิบายเป็นคำพูด: จำนวนที่นับมาแล้ว บวกกับจำนวนในส่วนที่เหลือของลิสต์ เท่ากับจำนวนทั้งหมด และ `count` ไม่มีทางเกินความยาวของลิสต์',
        names:
          'ใส่ชื่อเครตของคุณแทนที่ `spikes` ลูป `for` จะได้ชื่อตามตัวแปรของมัน ดังนั้น `x` จึงให้ชื่อ `loop-x` และ `x-iterator` คือส่วนที่เหลือของลิสต์',
        measure:
          'ส่วนนี้วางใน `record { … }` เดียวกัน ถัดจากเงื่อนไขคงตัวของลูป เป็นตัวเลขที่ลดลงเรื่อยๆ ชื่อลูปตั้งตามตัวแปรแรกในเงื่อนไข ในบรรทัดนี้ `&` เขียนแค่ `now.items` ไม่ใช่ `now.items.now`',
      },
    },

    'a-type-with-a-rule': {
      title: 'ชนิดข้อมูลที่มีกฎประจำตัว',
      search: 'สตรักต์ ชนิดข้อมูล คลาส อ็อบเจกต์ อีนัม ฟิลด์ เงื่อนไขคงตัว โมเดล struct class object enum field invariant model type',
      notes: {
        rule: 'ใครก็ตามที่สร้างหรือแก้ไข `Even` ต้องพิสูจน์กฎนี้ ส่วนคนอื่นเอาไปใช้ได้เลย โมเดลระบุว่าในสัญญามองเห็นมันเป็นแค่ตัวเลขตัวหนึ่ง',
      },
    },

    'files-of-a-project': {
      title: 'ไฟล์ต่างๆ ในโปรเจกต์',
      searchFirst: 'อยู่ไหน วางไว้ที่ไหน where put',
      search:
        'ไฟล์ โฟลเดอร์ โปรเจกต์ ติดตั้ง ตั้งค่า เริ่มต้น สร้างใหม่ ดาวน์โหลด เวอร์ชัน ไลบรารี เครต โครงสร้าง file folder project install setup create download library crate bazel',
      rows: {
        main: { says: 'ตัวโปรแกรมพร้อมสัญญา ส่วนไลบรารีใช้ `src/lib.rt`' },
        specs: { says: 'นิยามต่างๆ ที่สัญญาเรียกใช้' },
        proofs: { says: 'บทพิสูจน์ทั้งหมด' },
        invariants: { says: 'สิ่งที่จริงเสมอในแต่ละลูป' },
        build: { says: 'ชื่อเครตและสิ่งที่ต้องใช้ ไลบรารีใช้ `rattle_library`' },
        module: { says: 'ระบุตำแหน่งของ Rattle มีไฟล์เดียวสำหรับทั้งโปรเจกต์ในโฟลเดอร์บนสุด' },
        bazelVersion: { says: 'เวอร์ชันที่ถูกต้องของ Bazel คัดลอกจากโฟลเดอร์ของ Rattle ได้เลย' },
      },
    },

    commands: {
      title: 'คำสั่งที่ใช้บ่อย',
      search:
        'คำสั่ง รัน บิลด์ คอมไพล์ คอมไพเลอร์ ทดสอบ ตรวจ เทอร์มินัล เชลล์ ยืนยัน command run build compile compiler test check terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'ใช้ระหว่างทำงาน แสดงเป้าหมายที่ยังเปิดอยู่' },
        devOnly: { says: 'ตรวจเฉพาะฟังก์ชันที่ชื่อขึ้นต้นด้วย PREFIX' },
        devTests: { says: 'ตรวจฟังก์ชัน `#[test]` แบบเร็ว ยังไม่ใช่การตรวจจริง' },
        build: { says: 'การตรวจจริง คำสั่ง `.dev` ไม่นับ' },
        run: { says: 'ตรวจจริง แล้วรันโปรแกรมต่อทันที' },
        test: { says: 'รันฟังก์ชัน `#[test]` ของคุณ โดย TEST คือชื่อกฎ `rattle_test` ใน BUILD.bazel' },
        unproved: { says: 'ข้ามบทพิสูจน์ทั้งหมด จึงไม่มีการรับประกันใดๆ ต้องใส่ตัวเลือกเพิ่มตามที่ระบุใน README ของ Rattle' },
      },
    },

    'when-it-doesnt-work': {
      title: 'เมื่อมันไม่ทำงาน',
      search:
        'ผิดพลาด ข้อผิดพลาด เออร์เรอร์ ไม่ผ่าน พัง แก้ไข ปัญหา ติดค้าง ช่วย ดีบัก บั๊ก คำเตือน บิลด์ error fail fix problem broken wrong help stuck debug bug warning build',
      rows: {
        staysOpen: { says: 'เป้าหมายดูง่ายแต่ไม่ยอมปิด: เขียน `abbrev pub f` เพื่อให้บทพิสูจน์เปิดดูข้างในได้' },
        notAField: { says: 'ลูปมีชื่ออื่น ชื่อจริงจะแสดงอยู่ในรายการเป้าหมายที่พิมพ์ออกมา' },
        mixedNumbers: { says: 'ผสมเลขมีเครื่องหมายกับไม่ติดลบเข้าด้วยกัน ใช้ `<ℤ`, `+ℤ` และ `pos 5`' },
        boolAsType: { says: 'เขียน `b ≡ true` แทนที่จะเขียนแค่ `b`' },
        lost: { says: 'เติม `#[derive(Drop)]` ให้ชนิดข้อมูล หรือใส่ `T: Drop`' },
        unconfined: { says: 'คุณสั่งพิมพ์ออกจอ เติมเครื่องหมายกำกับ แล้วแยกคำสัญญาไปไว้อีกฟังก์ชัน' },
        omegaFails: { says: 'ขาดข้อเท็จจริงบางอย่าง หรือซับซ้อนเกินเลขคณิต อ่านค่าที่มันพิมพ์ออกมา หรือลองใช้ `grind`' },
      },
      notes: {
        nameNotFound:
          'หาชื่อไม่เจอ? ส่วนใหญ่มักลืมอิมพอร์ต เป้าหมายเกี่ยวกับลิสต์ยังเปิดอยู่หลัง push? ให้เขียนบรรทัดเหล่านี้แทนบรรทัดที่มี `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'เช็กก่อนปิดงาน',
      search: 'เช็กลิสต์ ตรวจสอบ เสร็จ พร้อม รีวิว อ่อน คุณภาพ ครบถ้วน checklist check finish ready review done weak quality',
      checklist: [
        'ผลลัพธ์ทุกแบบมีคำสัญญากำกับไว้แล้ว',
        'อธิบายทุกสิ่งที่เปลี่ยนไป รวมถึงสิ่งที่ต้องคงเดิมด้วย',
        'ไม่มี `requires` ข้อไหนที่เป็นไปไม่ได้',
        'ใส่ `#[total]` ไว้แล้ว ถ้าฟังก์ชันต้องจบการทำงานเสมอ',
        'ถ้าจงใจทำให้โค้ดผิด การบิลด์ต้องไม่ผ่าน',
        '`bazel build` จบลงด้วยสถานะออก 0',
      ],
    },

    'signs-to-copy': {
      title: 'สัญลักษณ์สำหรับคัดลอก',
      search:
        'สัญลักษณ์ เครื่องหมาย ตัวอักษร ยูนิโค้ด พิมพ์ คีย์บอร์ด พิเศษ คัดลอก วาง ลูกศร กรีก sign symbol character unicode type keyboard copy paste arrow greek',
      signs: {
        equals: 'เท่ากับ',
        notEqual: 'ไม่เท่ากับ',
        atMost: 'ไม่เกิน',
        arrow: 'ถ้า, ไปยัง',
        and: 'และ',
        or: 'หรือ',
        not: 'ไม่',
        lambda: 'แลมบ์ดา',
        cons: 'ต่อหน้า',
        mapsTo: 'ให้ค่า',
        always: 'จริงเสมอ',
        never: 'เท็จเสมอ',
        nat: 'จำนวนนับ',
        int: 'จำนวนเต็ม',
        input: 'อินพุต',
        instance: 'อินสแตนซ์',
        name: 'ชื่อ',
        level: 'ระดับ',
        chain: 'ต่อเชื่อม',
      },
    },
  },

  end: {
    unofficial: 'เว็บไซต์นี้ไม่เป็นทางการ Anthropic ไม่ได้เป็นผู้จัดทำหรือตรวจสอบ Rattle ยังใหม่มาก และไวยากรณ์ของสัญญายังเปลี่ยนแปลงอยู่',
    license: (repository, license) =>
      `โค้ดตัวอย่างที่ยาวกว่ามาจาก<a href="${repository}">คลังซอร์สโค้ดทางการ</a> Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>`,
    startPage: 'ไปที่หน้าเริ่มต้น',
  },

  paper: {
    intro: 'สิ่งที่คุณต้องเปิดดูซ้ำบ่อยๆ รวมไว้ในที่เดียว',
    moreFiles: 'ไฟล์เพิ่มเติมในโปรเจกต์',
    howToCopy: 'หากต้องการคัดลอกโค้ด ให้ใช้ปุ่มคัดลอกบนหน้าเว็บ',
    unofficial: 'ไม่เป็นทางการ: Anthropic ไม่ได้จัดทำหรือตรวจสอบแผ่นนี้',
    madeOn: (date) => `จัดทำเมื่อ ${date} Rattle ยังใหม่มาก และไวยากรณ์ของสัญญายังเปลี่ยนแปลงอยู่`,
  },

  script: {
    found: (n) => plural('th', n, { other: `พบ ${n} หัวข้อ เรียงตามความตรงที่สุด` }),
    foundAloud: (n) => plural('th', n, { other: `พบใน ${n} หัวข้อ` }),
    closestAloud: (n) => plural('th', n, { other: `ไม่มีหัวข้อที่มีคำเหล่านี้ครบทุกคำ นี่คือหัวข้อที่ใกล้เคียงที่สุด: ${n} หัวข้อ` }),
    nothing: (asked) => `ไม่พบเนื้อหาเกี่ยวกับ “${asked}” ลองใช้คำเดียว เช่น ลูป หรือเลือกหัวข้อจากรายการ`,
    copied: 'คัดลอกแล้ว',
    selectIt: 'เลือกข้อความเพื่อคัดลอก',
    copiedSign: (sign) => `คัดลอก ${sign} แล้ว`,
    cannotCopy: 'เบราว์เซอร์นี้ไม่อนุญาตให้หน้าเว็บคัดลอกอัตโนมัติ กรุณาเลือกข้อความแล้วคัดลอกเอง',
  },

  search: {
    small:
      'คือ เป็น ใน ของ ที่ กับ และ หรือ ให้ ได้ มี ไป มา จะ ก็ ต้อง ของฉัน ของคุณ เรา คุณ ฉัน อย่างไร ยังไง อะไร ไหน ที่ไหน ทำไม ใคร ไหม ครับ ค่ะ กรุณา ช่วย',
    soft: '? ถ้า เมื่อ ตรงไหน ใช้ ใช้งาน ต้องการ อยาก ทำ เขียน สร้าง บอก แสดง เยอะ มาก กี่ สิ่ง ของ รู้ เรียน หมายถึง ทำงาน ตัวอย่าง rattle วิธี แบบ',
    optional: 'ไม่ ไม่มี',
    failing: {
      lists: [
        [
          'ไม่',
          'ไม่ได้',
          'ไม่ยอม',
          'ไม่สามารถ',
          'ยังไม่',
          'บิลด์ไม่',
          'คอมไพล์ไม่',
          'รันไม่',
          'พิสูจน์ไม่',
          'ปิดไม่',
          'ตรวจไม่',
          'ทำไม่',
          'ใช้ไม่',
          'มันไม่',
        ],
        ['ทำงาน', 'ผ่าน', 'ได้', 'สำเร็จ', 'บิลด์', 'คอมไพล์', 'รัน', 'ออก', 'พัง', 'ติด', 'ผิดพลาด', 'เออร์เรอร์', 'ปิด', 'ตรง'],
      ],
      means: 'ไม่ผ่าน',
    },
    endings: 'ๆ',
    stem: 2,
  },
};
