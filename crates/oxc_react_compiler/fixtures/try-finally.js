import {identity, throwErrorWithMessageIf} from 'shared-runtime';

function useValue({value, shouldThrow}) {
  const log = [];
  let result = 'initial';
  try {
    log.push('try');
    throwErrorWithMessageIf(shouldThrow, 'thrown');
    result = identity(value);
  } finally {
    log.push('finally ' + result);
  }
  log.push('after');
  return {log, result};
}

function Component(props) {
  return JSON.stringify(useValue(props));
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 1, shouldThrow: false}],
  sequentialRenders: [
    {value: 1, shouldThrow: false},
    {value: 1, shouldThrow: false},
    {value: 2, shouldThrow: false},
    {value: 1, shouldThrow: false},
  ],
};
