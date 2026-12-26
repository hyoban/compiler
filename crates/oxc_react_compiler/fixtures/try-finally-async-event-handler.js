import {useEffect, useState} from 'react';

async function load(value) {
  await null;
  if (value === 'bad') {
    throw new Error('failed');
  }
  return value + ' loaded';
}

function Component({value}) {
  const [pending, setPending] = useState(true);
  const [result, setResult] = useState(null);
  const [runs, setRuns] = useState(0);
  const submit = async () => {
    setPending(true);
    try {
      if (value === 'skip') {
        setResult('skipped');
        return;
      }
      setResult(await load(value));
    } catch (error) {
      setResult(error.message);
    } finally {
      setPending(false);
      setRuns(count => count + 1);
    }
  };
  useEffect(() => {
    submit();
  }, [value]);
  return (
    <button disabled={pending} onClick={submit}>
      {result} {runs}
    </button>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 'good'}],
  sequentialRenders: [{value: 'good'}, {value: 'bad'}, {value: 'skip'}, {value: 'good'}],
};
