function run(kind, log) {
  try {
    log.push('try');
    if (kind === 'return') {
      return 'try return';
    }
    if (kind === 'call') {
      log.missing();
    }
    if (kind === 'catch throw') {
      log.missing();
    }
  } catch (error) {
    log.push('catch');
    if (kind === 'catch throw') {
      throw 'rethrown';
    }
    return 'catch return';
  } finally {
    log.push('finally');
  }
  log.push('after');
  return 'normal';
}

function capture(kind) {
  const log = [];
  let result;
  try {
    result = run(kind, log);
  } catch (error) {
    result = 'threw ' + error;
  }
  return [kind, result, ...log].join();
}

function Component({kinds}) {
  return kinds.map(kind => <div key={kind}>{capture(kind)}</div>);
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{kinds: ['normal', 'return', 'call', 'catch throw']}],
};
