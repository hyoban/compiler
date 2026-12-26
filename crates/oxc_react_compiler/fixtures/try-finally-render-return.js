import {makeArray, mutate, Stringify} from 'shared-runtime';

function Component({items, early}) {
  const values = makeArray(...items);
  let label;
  try {
    label = values.join();
    if (early) {
      return label;
    }
  } finally {
    values.push('finalized');
  }
  return <Stringify label={label} values={values} />;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{items: [1], early: false}],
  sequentialRenders: [
    {items: [1], early: false},
    {items: [1], early: true},
    {items: [1, 2], early: true},
    {items: [1, 2], early: false},
    {items: [1, 2], early: false},
  ],
};
