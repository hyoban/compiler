// Nested `finally` clauses produce phis that reach the same types along many paths.
// Type inference must not walk each path separately.
function run(env, list) {
  let a = 0,
    b = 'b',
    c = null;
  try {
    try {
      env.may(20);
    } catch (e21) {
      try {
        l6: for (let i6 = 0; i6 < 2; i6++) {
          env.may(24);
          env.may(25);
          a = a + 1;
        }
        env.log(26, c);
      } finally {
        try {
          env.may(27);
        } finally {
          b = env.may(32);
          env.may(33);
        }
        list.push(c);
      }
    } finally {
      try {
        return 'k40';
        try {
          list.push(c);
        } finally {
          env.log(41, a);
          env.may(42);
        }
      } finally {
        list.push(c);
      }
      throw a + 1;
    }
  } finally {
    try {
      if (env.t(43)) {
        l8: for (let i8 = 0; i8 < 2; i8++) {
          a = a;
        }
      }
      if (env.t(44)) {
        return;
      }
      env.may(45);
    } catch (e46) {
      env.log(46, String(e46));
      try {
        try {
          env.may(47);
          env.log(48, a);
          env.log(49, b);
        } catch (e50) {
          env.log(50, String(e50));
          env.may(51);
          env.may(52);
        } finally {
          b = a;
          a = c;
          a = env.may(53);
        }
      } finally {
        if (env.t(54)) {
          list.push(a);
          list.push(c);
        }
        try {
          list.push(b);
          list.push(a);
        } finally {
          list.push(c);
          env.log(55, c);
          list.push(c);
        }
        try {
          env.may(56);
          env.may(57);
        } finally {
          env.log(58, b);
        }
      }
    } finally {
      if (env.t(59)) {
        return list;
      }
    }
    l9: for (let i9 = 0; i9 < 2; i9++) {
      try {
        env.log(61, c);
      } finally {
        if (env.t(62)) {
          return env.may(63);
        }
        if (env.t(64)) {
          env.log(65, b);
        }
        try {
          a = 'k66';
        } catch (e67) {
          env.log(67, String(e67));
          list.push(c);
          b = b + 1;
        } finally {
          list.push(a);
        }
      }
    }
  }
  l10: for (let i10 = 0; i10 < 2; i10++) {
    if (env.t(102)) {
      if (env.t(103)) {
        c = 'k104';
      }
      try {
        env.may(105);
        env.log(106, b);
        env.log(107, a);
      } finally {
        env.may(108);
      }
    } else {
      try {
        c = env.val(109);
        env.may(110);
        env.may(111);
      } finally {
        env.log(112, a);
      }
    }
    l11: for (let i11 = 0; i11 < 2; i11++) {
      l12: for (let i12 = 0; i12 < 2; i12++) {
        a = env.val(113);
        env.may(114);
      }
      if (env.t(115)) {
        continue;
      }
      throw a;
    }
  }
}

function Component() {
  const log = [];
  const env = {
    t: id => id % 3 === 0,
    val: id => id,
    may: id => {
      if (id % 5 === 0) {
        throw id;
      }
      return id;
    },
    log: (...args) => {
      log.push(args.join(' '));
    },
  };
  let result;
  try {
    result = run(env, log);
  } catch (error) {
    result = 'threw ' + error;
  }
  return [result, ...log].join('; ');
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{}],
};
