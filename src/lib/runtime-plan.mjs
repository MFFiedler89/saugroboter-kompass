export function planRuntime(area, rate, extra, reserve, runtime) {
  if (![area,rate,extra,reserve,runtime].every(Number.isFinite) || area<=0 || area>1000 || rate<=0 || rate>10 || extra<0 || extra>600 || reserve<0 || reserve>100 || runtime<=0 || runtime>1000) throw new RangeError('Bitte alle Eingaben innerhalb der angegebenen Grenzen ausfüllen.');
  const duration=area/rate+extra;
  const needed=duration*(1+reserve/100);
  return {duration, needed, sufficient:runtime>=needed};
}
