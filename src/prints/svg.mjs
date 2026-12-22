// Two ways to make the code of a drawing shorter

// Line breaks are there for people who read the source, not for the browser
export const oneLine = (svg) => svg.replace(/\n\s*/g, '');

// 12.345678 becomes 12.34: nobody sees the rest
export const twoDecimals = (svg) => svg.replace(/(\d+\.\d{2})\d+/g, '$1');
