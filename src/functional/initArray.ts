export function initArray(length: number, val: any) {
  let arr = [];
  for (let i = 0; i < length; i += 1) {
    arr.push(val);
  }
  return arr;
}
