export const ifLog = (msg: string, cond: boolean) => {
  if (cond) {
    console.log(msg);
  }
  return cond;
};
