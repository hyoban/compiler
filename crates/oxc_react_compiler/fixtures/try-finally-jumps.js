function run(log) {
  outer: for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      try {
        if (j === 1 && i === 0) {
          continue outer;
        }
        if (i === 1) {
          break;
        }
        if (i === 3) {
          break outer;
        }
        if (j === 0) {
          continue;
        }
        switch (j) {
          case 1:
            break;
          default:
            log.push('default');
        }
        log.push('body ' + i + j);
      } finally {
        log.push('finally ' + i + j);
      }
      log.push('after ' + i + j);
    }
    log.push('outer ' + i);
  }
  label: try {
    if (log.length > 0) {
      break label;
    }
    log.push('unreachable');
  } finally {
    log.push('label finally');
  }
  return log;
}

function Component() {
  return run([]).join('; ');
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{}],
};
