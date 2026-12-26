// @validateNoJSXInTryStatements
import {identity} from 'shared-runtime';

function Component({value}) {
  let element;
  let finalized = false;
  try {
    identity(value).missing.property;
  } catch {
    element = <div>{value}</div>;
  } finally {
    finalized = true;
  }
  return finalized ? element : null;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 'a'}],
  sequentialRenders: [{value: 'a'}, {value: 'a'}, {value: 'b'}],
};
