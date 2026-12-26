function run(kind, log) {
  for (const item of ['a', 'b']) {
    try {
      try {
        log.push(item);
        if (kind === 'return') {
          return item;
        }
        if (kind === 'throw') {
          throw item;
        }
        if (kind === 'continue') {
          continue;
        }
        if (kind === 'break') {
          break;
        }
      } finally {
        log.push('inner');
      }
      log.push('between');
    } finally {
      log.push('outer');
      try {
        log.push('cleanup');
      } finally {
        log.push('cleanup finally');
      }
    }
    log.push('after');
  }
  return 'end';
}

function capture(kind) {
  const log = [];
  try {
    return [run(kind, log), ...log].join();
  } catch (error) {
    return ['threw ' + error, ...log].join();
  }
}

function Component({kinds}) {
  return kinds.map(kind => <div key={kind}>{capture(kind)}</div>);
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{kinds: ['normal', 'return', 'throw', 'continue', 'break']}],
};
