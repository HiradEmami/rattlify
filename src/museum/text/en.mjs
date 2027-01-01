// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'The Museum of Software Bugs',
  description: 'Explore four real failures. Change an input, break a promise and try a fix.',
  intro: 'Four real failures. Can you catch them with a contract?',
  open: 'Visit the museum',
  home: 'Back to Rattlify',
  language: 'Language',
  theme: 'Switch light and dark mode',
  share: 'Share',
  close: 'Close',
  gallery: 'Choose an exhibit',
  exhibit: (n) => 'Exhibit ' + n,
  run: 'Try it yourself',
  fail: 'Promise broken',
  pass: 'Promise kept',
  skip: 'Call excluded',
  fix: 'Try a fix',
  undo: 'Undo fix',
  reset: 'Reset example',
  playground: 'Open in Playground',
  draft: 'Museum example',
  next: 'Next exhibit',
  first: 'First exhibit',
  decrease: 'Decrease input',
  increase: 'Increase input',
  tiny: 'These simplified examples run in Rattlify’s simulator. The original systems used different software.',
  noScript: 'Enable JavaScript to try the contracts.',
  badLink: 'This exhibit link is invalid. The tour starts here.',
  shareTitle: 'Share this exhibit',
  shareNote: 'The link opens this exhibit with the same input and code. Your stamps stay in this browser.',
  copy: 'Copy link',
  copied: 'Copied',
  fallback: 'Select the link and copy it manually.',
  ticket: 'Museum ticket',
  stamps: (n, total) => n + ' / ' + total + ' stamps',
  earned: 'Stamp collected',
  unearned: 'Still to collect',
  hint: 'Break the promise, then fix it with the same input to collect a stamp.',
  complete: 'Tour complete!',
  finale: 'You caught all four bugs. Each stamp marks a case you tested and repaired.',
  print: 'Print ticket',
  revisit: 'Back to exhibits',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Integer overflow',
      title: 'One number too large',
      history:
        'On Ariane 5’s first flight, a value exceeded the range of a signed 16-bit integer. The same conversion error shut down both inertial reference systems.',
      source: 'Flight 501 inquiry (PDF)',
      label: 'Amount above 32,700',
      fail: (n, result) =>
        '32,700 + ' +
        n +
        ' = ' +
        Number(result).toLocaleString('en') +
        '. The largest signed 16-bit integer is 32,767. Try 67.',
      skip: (n) =>
        'The new requirement excludes ' +
        (32700 + n).toLocaleString('en') +
        ' before conversion. The caller still needs a fallback or a wider type.',
      pass: (n, result) =>
        'The result is ' + Number(result).toLocaleString('en') + '. It fits. Move past 67 to cross the limit.',
      note: 'We use u64 to calculate the value and model only the upper limit of the conversion.',
    },
    mars: {
      name: 'Mars Climate Orbiter',
      topic: 'Unit mismatch',
      title: 'A missing conversion',
      history:
        'Ground software sent thruster impulses in pound-force seconds. Navigation expected newton-seconds and underestimated the effect by a factor of about 4.45. NASA lost the orbiter.',
      source: 'NASA mishap report (PDF)',
      label: 'Impulse in lbf·s',
      fail: (n, result, want) =>
        'Reading ' +
        n +
        ' lbf·s as ' +
        result +
        ' N·s makes the impulse too small. The model expects ' +
        want +
        ' N·s.',
      pass: (n, want) =>
        n === 0
          ? 'Zero looks the same in either unit. Try a positive impulse to expose the difference.'
          : 'The function now converts ' + n + ' lbf·s to about ' + want + ' N·s. The units agree.',
      note: 'We approximate the factor as 445 / 100 and use multiples of 20 so the model needs no rounding.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Leap day',
      title: 'The date that never was',
      history:
        'On February 29, 2012, Azure added a year to set a certificate’s expiry date. February 29, 2013 did not exist. The error disrupted service.',
      source: 'Microsoft incident report',
      label: 'Day in February 2012',
      fail: () => 'Copying day 29 into 2013 produces an invalid date. That February had only 28 days.',
      pass: (n, result) =>
        n === 29
          ? 'The model uses February 28, 2013, the last valid day of that month.'
          : 'February ' + result + ' exists in both years. Try day 29.',
      note: 'We chose to use the last valid day. A different expiry policy might choose March 1.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Capacity limit',
      title: 'Too few left running',
      history:
        'During maintenance in Northern Virginia, an incorrect input took more servers offline than intended. Two S3 subsystems had to restart, interrupting service.',
      source: 'AWS incident report',
      label: 'Servers to take offline',
      fail: (n, result) =>
        'Taking ' + n + ' of 12 offline leaves ' + result + '. This example needs at least 4 running.',
      pass: (n, result) => 'The pool keeps ' + result + ' of 12 running. Try taking more than 8 offline.',
      skip: (n) =>
        'The precondition blocks a request for ' + n + '. The caller must leave at least 4 of the 12 online.',
      note: 'The server counts are illustrative. AWS added checks for minimum capacity after the incident.',
    },
  },
};
