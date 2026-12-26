function Component({log}) {
  try {
    log.push('try');
    log.missing.property;
  } finally {
    log.push('finally');
    console.log(log.join());
  }
  return 'unreachable';
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{log: []}],
};
