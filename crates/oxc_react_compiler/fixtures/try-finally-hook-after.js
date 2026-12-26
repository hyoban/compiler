import {useState} from 'react';

function Component({log}) {
  let size = 0;
  try {
    size = log.length;
  } finally {
    size += 1;
  }
  const [state] = useState('state');
  return state + size;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{log: []}],
  sequentialRenders: [{log: []}, {log: [1]}, {log: [1]}],
};
