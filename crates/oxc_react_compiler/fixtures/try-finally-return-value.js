function primitive() {
  let count = 1;
  try {
    return count;
  } finally {
    count = 2;
  }
}

function object(value) {
  const result = {value};
  try {
    return result;
  } finally {
    result.finalized = true;
  }
}

function empty(log) {
  try {
    if (log.length === 0) {
      return;
    }
    log.push('unreachable');
  } finally {
    log.push('finally');
  }
  return 'unreachable';
}

function Component({value}) {
  const log = [];
  const result = [primitive(), object(value), String(empty(log)), log];
  return JSON.stringify(result);
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 'a'}],
  sequentialRenders: [{value: 'a'}, {value: 'a'}, {value: 'b'}],
};
