function returnOverReturn(log) {
  try {
    return log.push('try');
  } finally {
    return 'finally';
  }
}

function returnOverError(log) {
  try {
    return log.missing.property;
  } finally {
    return 'finally';
  }
}

function returnOverThrow(log) {
  try {
    throw 'error';
  } finally {
    return 'finally';
  }
}

function breakOverReturn(log) {
  while (true) {
    try {
      return 'try';
    } finally {
      log.push('finally');
      break;
    }
  }
  return 'after loop';
}

function continueOverThrow(log) {
  for (const item of [1, 2, 3]) {
    try {
      throw item;
    } finally {
      log.push(item);
      if (item < 3) {
        continue;
      }
      return 'item ' + item;
    }
  }
}

function throwOverReturn(log) {
  try {
    return 'try';
  } finally {
    throw 'finally error';
  }
}

function capture(fn) {
  const log = [];
  try {
    return [fn(log), ...log].join();
  } catch (error) {
    return ['threw ' + error, ...log].join();
  }
}

function Component() {
  return [
    capture(returnOverReturn),
    capture(returnOverError),
    capture(returnOverThrow),
    capture(breakOverReturn),
    capture(continueOverThrow),
    capture(throwOverReturn),
  ].join('; ');
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{}],
};
