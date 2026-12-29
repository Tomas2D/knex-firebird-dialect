# Changelog

<a name="2.2.1"></a>
## 2.2.1 (2026-12-30)

### Fixed

-  🐛 Share one native client between connections [[1e04a2e](https://github.com/Tomas2D/knex-firebird-dialect/commit/1e04a2e)]

  Every pooled connection had its own native client. After it was garbage collected, the next Firebird error could kill the process with SIGSEGV. A connection lost during a query is now also released from memory.

<a name="2.2.0"></a>
## 2.2.0 (2026-12-08)

### Fixed

-  🐛 Run queries of `knex.transaction()` in its Firebird transaction [[90df377](https://github.com/Tomas2D/knex-firebird-dialect/commit/90df377)]

  Every query used to start and commit a transaction of its own, so `knex.transaction()` was not atomic and `rollback()` undid nothing. Queries now run in the transaction, and uncommitted writes become visible only on commit. Code that relied on writes persisting without `commit()` must now commit.
-  🐛 `READ_COMMITTED` transactions use `RECORD_VERSION`, so reads no longer wait for uncommitted row versions of other transactions

<a name="2.1.7"></a>
## 2.1.7 (2026-10-23)

### Fixed

-  🐛 Restore node-firebird-driver-native as a runtime dependency [[ed9fe8a](https://github.com/Tomas2D/knex-firebird-dialect/commit/ed9fe8a5f2ea34f39c1138d1a86ba2509204833b)]


<a name="2.1.6"></a>
## 2.1.6 (2026-10-23)

### Fixed

-  🐛 Return rows for raw queries with RETURNING [[358915f](https://github.com/Tomas2D/knex-firebird-dialect/commit/358915f21294f4ecd63e85cc7d0851ba05a97b82)]
-  🐛 Read blobs spanning multiple segments in full [[1cf5c0f](https://github.com/Tomas2D/knex-firebird-dialect/commit/1cf5c0f82ebf5a62e1e84d4bd3dc5a9ac9f76496)]

### Miscellaneous

-  chore(deps): bump dependencies [[7a71fac](https://github.com/Tomas2D/knex-firebird-dialect/commit/7a71fac97a7f9e93a8895b2d9ff0f5e7ad719d00)]


<a name="2.1.5"></a>
## 2.1.5 (2026-10-22)

### Added

-  ✨ Support query cancellation and bound the connection ping [[376e4b5](https://github.com/Tomas2D/knex-firebird-dialect/commit/376e4b575e75744d5210617a09abab46f718f755)]

### Fixed

-  🐛 Always roll back the Firebird transaction when a knex transaction fails [[c7b4af9](https://github.com/Tomas2D/knex-firebird-dialect/commit/c7b4af9bc76b0f902563260ff3d071c5e266b1d3)]

### Miscellaneous

-  chore(deps): bump node-firebird-driver-native from 3.2.2 to 3.3.0 [[fca4711](https://github.com/Tomas2D/knex-firebird-dialect/commit/fca4711590325ac02252684f115e1bcbd2677994)]


<a name="2.1.4"></a>
## 2.1.4 (2025-11-08)

### Added

-  ✨ Use fb ping to validate given connection [[95184d0](https://github.com/Tomas2D/knex-firebird-dialect/commit/95184d00f0d562bb5db129032abe78cb99053489)]

### Miscellaneous

-  chore: bump nodejs version [[b760eab](https://github.com/Tomas2D/knex-firebird-dialect/commit/b760eabc1ee62aafcfa9c27cbf2c4f862b201bcb)]


<a name="2.1.3"></a>
## 2.1.3 (2025-03-29)

### Fixed

-  🐛 return an array instead of the object for the &quot;insert&quot; method [[9ded650](https://github.com/Tomas2D/knex-firebird-dialect/commit/9ded6508b652d87e5a9ce792be96e7b1369b3c06)]

### Miscellaneous

-  chore: update package.json [[6229f9e](https://github.com/Tomas2D/knex-firebird-dialect/commit/6229f9e5c068eb3085881adfc55c92765e74531c)]
-  chore: reformat files [[b277b73](https://github.com/Tomas2D/knex-firebird-dialect/commit/b277b739d2644914b01084bb42455226611684e1)]
-  chore: update package.json [[0976c52](https://github.com/Tomas2D/knex-firebird-dialect/commit/0976c5284c73d0facb329107a8a0159b2db9a575)]
-  chore(deps): update node-firebird-driver-native [[4ebe339](https://github.com/Tomas2D/knex-firebird-dialect/commit/4ebe3397049e222ae77b2a8060920f76d466ace8)]
-  ci: update firebird installation [[bd270a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/bd270a9c2927868626ec23789779927c4aec7839)]


<a name="2.1.2"></a>
## 2.1.2 (2025-01-25)

### Fixed

- 🐛 Properly detects error message from the Firebird driver [[ee92ff1](https://github.com/Tomas2D/knex-firebird-dialect/commit/ee92ff15e840b9c6dd01f9e504ce0ebe6c1c102e)]

### Miscellaneous

-  Merge pull request [#410](https://github.com/Tomas2D/knex-firebird-dialect/issues/410) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.26.4 [[920de74](https://github.com/Tomas2D/knex-firebird-dialect/commit/920de74eaf43154c8fbc72bc1eda8afc9798d894)]
-  Bump @babel/cli from 7.25.9 to 7.26.4 [[928e763](https://github.com/Tomas2D/knex-firebird-dialect/commit/928e763277b447d7565ad70fdd7069d7c168d013)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.25.9 to 7.26.3 [[33c04a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/33c04a956735f90e602b49057c544b33b15a129f)]
-  Merge pull request [#409](https://github.com/Tomas2D/knex-firebird-dialect/issues/409) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.26.3 [[282be2a](https://github.com/Tomas2D/knex-firebird-dialect/commit/282be2adc70546faab25611db5afe725eb33a7a6)]
-  Merge pull request [#407](https://github.com/Tomas2D/knex-firebird-dialect/issues/407) from Tomas2D/dependabot/npm_and_yarn/eslint-9.16.0 [[2cf3fa8](https://github.com/Tomas2D/knex-firebird-dialect/commit/2cf3fa89262fe37c2dd7238bb512f9eb800ab6b7)]
-  Merge pull request [#408](https://github.com/Tomas2D/knex-firebird-dialect/issues/408) from Tomas2D/dependabot/npm_and_yarn/node-firebird-driver-native-3.2.2 [[44a941f](https://github.com/Tomas2D/knex-firebird-dialect/commit/44a941fbbeb3cc99140587ce48c807d1832ec913)]
-  Bump node-firebird-driver-native from 3.2.0 to 3.2.2 [[114fb7c](https://github.com/Tomas2D/knex-firebird-dialect/commit/114fb7c8e984ee66c4f8a3b907fe80ef8f7ef178)]
-  Bump eslint from 9.15.0 to 9.16.0 [[c42e9cb](https://github.com/Tomas2D/knex-firebird-dialect/commit/c42e9cb500af546e6426500cad5f34743f21f709)]
-  Merge pull request [#405](https://github.com/Tomas2D/knex-firebird-dialect/issues/405) from Tomas2D/dependabot/npm_and_yarn/eslint-9.15.0 [[be5253e](https://github.com/Tomas2D/knex-firebird-dialect/commit/be5253e3bfa1485f374a8b787b1655029d5a61a1)]
-  Bump eslint from 9.14.0 to 9.15.0 [[d44662a](https://github.com/Tomas2D/knex-firebird-dialect/commit/d44662a7d4ff0d3e119c467ea25136ee1fe8b7e5)]
-  Merge pull request [#406](https://github.com/Tomas2D/knex-firebird-dialect/issues/406) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.7 [[61b5849](https://github.com/Tomas2D/knex-firebird-dialect/commit/61b58497e7212762d2ce55a0bd76144a43c132bb)]
-  Bump husky from 9.1.6 to 9.1.7 [[65b1bfd](https://github.com/Tomas2D/knex-firebird-dialect/commit/65b1bfd2a6a94889d237f16d8ebf5adeaeea6dd2)]
-  Merge pull request [#399](https://github.com/Tomas2D/knex-firebird-dialect/issues/399) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.26.0 [[b4e9b71](https://github.com/Tomas2D/knex-firebird-dialect/commit/b4e9b71998e0a9c89d46f2ac5d6bcedea603894a)]
-  Merge pull request [#403](https://github.com/Tomas2D/knex-firebird-dialect/issues/403) from Tomas2D/dependabot/npm_and_yarn/eslint-9.14.0 [[1c34b2e](https://github.com/Tomas2D/knex-firebird-dialect/commit/1c34b2e4cc56f9feefa55e05285914364e91ec00)]
-  Bump eslint from 9.13.0 to 9.14.0 [[88592f1](https://github.com/Tomas2D/knex-firebird-dialect/commit/88592f166768e84671a6d8a3d990bdf1df5d3b27)]
-  Bump @babel/core from 7.25.8 to 7.26.0 [[c62402c](https://github.com/Tomas2D/knex-firebird-dialect/commit/c62402ce2f8347cb5456b7fbafd7a802ccbec645)]


<a name="2.1.1"></a>
## 2.1.1 (2024-11-11)

### Fixed

- 🐛 Correctly detects broken connection error message [[2227af7](https://github.com/Tomas2D/knex-firebird-dialect/commit/2227af7434502d4e3812f720e0f7ff91b767ccb2)]

### Miscellaneous

-  Merge pull request [#397](https://github.com/Tomas2D/knex-firebird-dialect/issues/397) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.25.9 [[d67f943](https://github.com/Tomas2D/knex-firebird-dialect/commit/d67f943970289310992a7a55a305e78cc69dd9b4)]
-  Merge pull request [#404](https://github.com/Tomas2D/knex-firebird-dialect/issues/404) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.9.0 [[386f57a](https://github.com/Tomas2D/knex-firebird-dialect/commit/386f57a8f4cec5b009f4366a3a3a37c89f475f43)]
-  Bump eslint-plugin-jest from 28.8.3 to 28.9.0 [[757817c](https://github.com/Tomas2D/knex-firebird-dialect/commit/757817c248312e5693e2be35ef7d3f9910510bd1)]
-  Merge pull request [#402](https://github.com/Tomas2D/knex-firebird-dialect/issues/402) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.25.9 [[2a91114](https://github.com/Tomas2D/knex-firebird-dialect/commit/2a911144087d16b224149e32f8ae1a97ce1c2228)]
-  Bump @babel/plugin-transform-runtime from 7.25.7 to 7.25.9 [[6c0a50f](https://github.com/Tomas2D/knex-firebird-dialect/commit/6c0a50f50b1731b3c489e4db0cff396f6c72ea85)]
-  Merge pull request [#396](https://github.com/Tomas2D/knex-firebird-dialect/issues/396) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.25.9 [[8919458](https://github.com/Tomas2D/knex-firebird-dialect/commit/891945862c61d90b09a02880c90cc9d87120dd70)]
-  Merge pull request [#401](https://github.com/Tomas2D/knex-firebird-dialect/issues/401) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.26.0 [[480cb5b](https://github.com/Tomas2D/knex-firebird-dialect/commit/480cb5ba6d35ddd9e48ea2269960eac8c347b7b1)]
-  Bump @babel/preset-env from 7.25.8 to 7.26.0 [[dc46868](https://github.com/Tomas2D/knex-firebird-dialect/commit/dc4686812ba675ae4f020520a0c18e19bbe6b32a)]
-  Merge pull request [#400](https://github.com/Tomas2D/knex-firebird-dialect/issues/400) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.26.0 [[b8d5e9c](https://github.com/Tomas2D/knex-firebird-dialect/commit/b8d5e9c569d877260c1cf20df60a12e70cf1a630)]
-  Bump @babel/runtime from 7.25.7 to 7.26.0 [[cd0ff72](https://github.com/Tomas2D/knex-firebird-dialect/commit/cd0ff72bab70f7fddbe4d749d32578db7a9650db)]
-  Bump @babel/cli from 7.25.7 to 7.25.9 [[ba062e7](https://github.com/Tomas2D/knex-firebird-dialect/commit/ba062e7cbf7da764d6255a665bed621828d29c40)]
-  Bump @babel/eslint-parser from 7.25.8 to 7.25.9 [[07e95f2](https://github.com/Tomas2D/knex-firebird-dialect/commit/07e95f2fd8228e6203aaad97daf26d926e6bc452)]
-  Merge pull request [#393](https://github.com/Tomas2D/knex-firebird-dialect/issues/393) from Tomas2D/dependabot/npm_and_yarn/eslint-9.13.0 [[5b682f2](https://github.com/Tomas2D/knex-firebird-dialect/commit/5b682f22855ceab6283295fce4240430eeb16354)]
-  Bump eslint from 9.12.0 to 9.13.0 [[ba8fa2d](https://github.com/Tomas2D/knex-firebird-dialect/commit/ba8fa2d31e381733f1fd22729bcf807cc18bb152)]
-  Merge pull request [#391](https://github.com/Tomas2D/knex-firebird-dialect/issues/391) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.25.8 [[b892155](https://github.com/Tomas2D/knex-firebird-dialect/commit/b892155153f2dd88e0dbe2e8d2e2c234d5aa7a1c)]
-  Merge pull request [#392](https://github.com/Tomas2D/knex-firebird-dialect/issues/392) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.25.8 [[adbfd8b](https://github.com/Tomas2D/knex-firebird-dialect/commit/adbfd8b6c3c10e1e1913260ac2b6e4570b25be0d)]
-  Bump @babel/core from 7.25.7 to 7.25.8 [[f424ee4](https://github.com/Tomas2D/knex-firebird-dialect/commit/f424ee4034ed2af7fd628c9430bbb5b690fc1257)]
-  Bump @babel/eslint-parser from 7.25.1 to 7.25.8 [[2920cd3](https://github.com/Tomas2D/knex-firebird-dialect/commit/2920cd3cd1585af112b0b4848378343f5a90f9bf)]


<a name="2.1.0"></a>
## 2.1.0 (2024-10-11)

### Added

- ✨ Improve connection error handling [[fab2784](https://github.com/Tomas2D/knex-firebird-dialect/commit/fab278443fcf196cd3eed27092f88e34adcf75da)]

### Miscellaneous

-  Merge pull request [#390](https://github.com/Tomas2D/knex-firebird-dialect/issues/390) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.25.8 [[d6043fe](https://github.com/Tomas2D/knex-firebird-dialect/commit/d6043fe72732a316e1401fe766f74c0b0d1647b9)]
-  Merge pull request [#388](https://github.com/Tomas2D/knex-firebird-dialect/issues/388) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.25.7 [[14535ce](https://github.com/Tomas2D/knex-firebird-dialect/commit/14535ce028ef12e1d67b50d29e4f2b6c60d61bf5)]
-  Merge pull request [#383](https://github.com/Tomas2D/knex-firebird-dialect/issues/383) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.25.7 [[0e5f3f5](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e5f3f57c2318e035dab98c571f749807e48b651)]
-  Merge pull request [#389](https://github.com/Tomas2D/knex-firebird-dialect/issues/389) from Tomas2D/dependabot/npm_and_yarn/eslint-9.12.0 [[52900de](https://github.com/Tomas2D/knex-firebird-dialect/commit/52900de87be123ae0e804bb4d670010f9e5a2a52)]
-  Bump @babel/preset-env from 7.25.4 to 7.25.8 [[e8151a8](https://github.com/Tomas2D/knex-firebird-dialect/commit/e8151a86a7216c71dd11beaf34532437b1eedce3)]
-  Bump eslint from 9.11.1 to 9.12.0 [[6c6b760](https://github.com/Tomas2D/knex-firebird-dialect/commit/6c6b7603df8ffd275d67528d25c8f7f44902dc39)]
-  Bump @babel/cli from 7.25.6 to 7.25.7 [[6140b5e](https://github.com/Tomas2D/knex-firebird-dialect/commit/6140b5e37807596c30bc8f6029465f71ecedf89a)]
-  Merge pull request [#385](https://github.com/Tomas2D/knex-firebird-dialect/issues/385) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.25.7 [[9bc2e16](https://github.com/Tomas2D/knex-firebird-dialect/commit/9bc2e16a3d7ee86ae782751dffbcf781da67b5c1)]
-  Merge pull request [#382](https://github.com/Tomas2D/knex-firebird-dialect/issues/382) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.25.7 [[163adef](https://github.com/Tomas2D/knex-firebird-dialect/commit/163adef4fe983207aaddcc8e25ea5bca03865c57)]
-  Merge pull request [#386](https://github.com/Tomas2D/knex-firebird-dialect/issues/386) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.25.7 [[b2c6b8d](https://github.com/Tomas2D/knex-firebird-dialect/commit/b2c6b8d28b3dbe6662d469b9f8575c650f3468a1)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.24.8 to 7.25.7 [[f7cab49](https://github.com/Tomas2D/knex-firebird-dialect/commit/f7cab49c441251ff5607d091cebbfcf10e0744bb)]
-  Bump @babel/plugin-transform-runtime from 7.25.4 to 7.25.7 [[4e4aba8](https://github.com/Tomas2D/knex-firebird-dialect/commit/4e4aba8c16efcf04b02ad41d37f10070006b0f9d)]
-  Bump @babel/core from 7.25.2 to 7.25.7 [[c6b8f8f](https://github.com/Tomas2D/knex-firebird-dialect/commit/c6b8f8f7dcb7cbb09aeb135be89c5c0faf12f496)]
-  Bump @babel/runtime from 7.25.6 to 7.25.7 [[3d5d45c](https://github.com/Tomas2D/knex-firebird-dialect/commit/3d5d45c787a45632af229138e242cb5de53cc104)]
-  Merge pull request [#381](https://github.com/Tomas2D/knex-firebird-dialect/issues/381) from Tomas2D/dependabot/npm_and_yarn/eslint-9.11.1 [[4f85e3f](https://github.com/Tomas2D/knex-firebird-dialect/commit/4f85e3f8243caf1446a3d14bffd34a2d398733ed)]
-  Bump eslint from 9.11.0 to 9.11.1 [[6d6b21a](https://github.com/Tomas2D/knex-firebird-dialect/commit/6d6b21a37e4ab9648233b80b9680e1910ad2b8a6)]
-  Merge pull request [#380](https://github.com/Tomas2D/knex-firebird-dialect/issues/380) from Tomas2D/dependabot/npm_and_yarn/eslint-9.11.0 [[66c2248](https://github.com/Tomas2D/knex-firebird-dialect/commit/66c2248d1f5dcd3bf7c1e670a21277f5b3f6c465)]
-  Bump eslint from 9.10.0 to 9.11.0 [[a8e4ba3](https://github.com/Tomas2D/knex-firebird-dialect/commit/a8e4ba3a72a36544e718906b1e9d027d203ab670)]
-  Merge pull request [#378](https://github.com/Tomas2D/knex-firebird-dialect/issues/378) from Tomas2D/dependabot/npm_and_yarn/eslint-9.10.0 [[09d9dfe](https://github.com/Tomas2D/knex-firebird-dialect/commit/09d9dfe930c3c7e911e9b8bae1be31c09f878e99)]
-  Merge pull request [#379](https://github.com/Tomas2D/knex-firebird-dialect/issues/379) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.6 [[8929cd0](https://github.com/Tomas2D/knex-firebird-dialect/commit/8929cd002eeb8003f9570daa0484bdc94e4702bf)]
-  Bump eslint from 9.9.1 to 9.10.0 [[eb1675f](https://github.com/Tomas2D/knex-firebird-dialect/commit/eb1675f1a4b4e7486e0ad24439e39ab08202e2d4)]
-  Bump husky from 9.1.5 to 9.1.6 [[2a16d81](https://github.com/Tomas2D/knex-firebird-dialect/commit/2a16d819b47538e8f8527829dcd6b16c0a143bb2)]
-  Merge pull request [#377](https://github.com/Tomas2D/knex-firebird-dialect/issues/377) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.8.3 [[fa23a39](https://github.com/Tomas2D/knex-firebird-dialect/commit/fa23a391a68a0343271563740de989cb579e7067)]
-  Bump eslint-plugin-jest from 28.8.2 to 28.8.3 [[c87e7e4](https://github.com/Tomas2D/knex-firebird-dialect/commit/c87e7e4375899bcad7d1749e0a0ff88fe874c97c)]


<a name="2.0.4"></a>
## 2.0.4 (2024-09-04)

### Fixed

- 🐛 return response object for raw queries [[27ede82](https://github.com/Tomas2D/knex-firebird-dialect/commit/27ede829ff5933335a8df376868ea44f928330d6)]

### Miscellaneous

-  Merge pull request [#376](https://github.com/Tomas2D/knex-firebird-dialect/issues/376) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.8.2 [[e0a7b81](https://github.com/Tomas2D/knex-firebird-dialect/commit/e0a7b813cc2fdd6e3c44684c06b27b8081cfd4f7)]
-  Bump eslint-plugin-jest from 28.8.1 to 28.8.2 [[d17fb68](https://github.com/Tomas2D/knex-firebird-dialect/commit/d17fb6816ac1fd2ba7e87e4dfb5bfbb5b58e6874)]
-  Merge pull request [#375](https://github.com/Tomas2D/knex-firebird-dialect/issues/375) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.25.6 [[888b924](https://github.com/Tomas2D/knex-firebird-dialect/commit/888b924efc01acdcdbf19415494c5129d3ead8ed)]
-  Bump @babel/cli from 7.24.8 to 7.25.6 [[df0c4ad](https://github.com/Tomas2D/knex-firebird-dialect/commit/df0c4ad34dcf0b046cbd023303b9ad3e7cb343a1)]
-  Merge pull request [#367](https://github.com/Tomas2D/knex-firebird-dialect/issues/367) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.5 [[f19d715](https://github.com/Tomas2D/knex-firebird-dialect/commit/f19d71569f118aad3bb128def66f78e172f7e499)]
-  Merge pull request [#368](https://github.com/Tomas2D/knex-firebird-dialect/issues/368) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.25.4 [[656affc](https://github.com/Tomas2D/knex-firebird-dialect/commit/656affc900256323f5cd315994f1cedadc7e0f80)]
-  Merge pull request [#372](https://github.com/Tomas2D/knex-firebird-dialect/issues/372) from Tomas2D/dependabot/npm_and_yarn/eslint-9.9.1 [[a82507f](https://github.com/Tomas2D/knex-firebird-dialect/commit/a82507f5d4117852759358657648613a01192609)]
-  Merge pull request [#373](https://github.com/Tomas2D/knex-firebird-dialect/issues/373) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.8.1 [[99b18ef](https://github.com/Tomas2D/knex-firebird-dialect/commit/99b18efcd49a51eb2222d6b0bd5cff7ff2c819c6)]
-  Merge pull request [#374](https://github.com/Tomas2D/knex-firebird-dialect/issues/374) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.25.6 [[4d517e8](https://github.com/Tomas2D/knex-firebird-dialect/commit/4d517e8301fea3d9d563f38c2a4efa5136fc2771)]
-  Bump eslint from 9.9.0 to 9.9.1 [[1bfb26a](https://github.com/Tomas2D/knex-firebird-dialect/commit/1bfb26a50def708610a2c8a5bcbace9cd28fafaf)]
-  Bump @babel/runtime from 7.25.4 to 7.25.6 [[6dc42c3](https://github.com/Tomas2D/knex-firebird-dialect/commit/6dc42c3dd16032a442eda30e683f78f21b3d64f7)]
-  Bump eslint-plugin-jest from 28.8.0 to 28.8.1 [[ebc8bb7](https://github.com/Tomas2D/knex-firebird-dialect/commit/ebc8bb7301f189a79cb6e383c246078f4f856ec6)]
-  Merge pull request [#369](https://github.com/Tomas2D/knex-firebird-dialect/issues/369) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.25.4 [[39803b4](https://github.com/Tomas2D/knex-firebird-dialect/commit/39803b4bff51543b5212fd828e5b867953991292)]
-  Bump @babel/plugin-transform-runtime from 7.24.7 to 7.25.4 [[949e1f3](https://github.com/Tomas2D/knex-firebird-dialect/commit/949e1f36d06beb799d6adc7f84cfe3c10044676b)]
-  Bump @babel/preset-env from 7.25.3 to 7.25.4 [[8a56bcf](https://github.com/Tomas2D/knex-firebird-dialect/commit/8a56bcfec3561fa6a7c46464f72407a5b4c6a1fb)]
-  Bump husky from 9.1.4 to 9.1.5 [[37131f4](https://github.com/Tomas2D/knex-firebird-dialect/commit/37131f4d516db468c2b9b5e60c9f216e12fbad3e)]


<a name="2.0.3"></a>
## 2.0.3 (2024-08-24)

### Fixed

- 🐛 do not modify database path [[cbba777](https://github.com/Tomas2D/knex-firebird-dialect/commit/cbba7779666d40179c48248a54fbb94c362f9ed7)]

### Miscellaneous

-  Merge pull request [#370](https://github.com/Tomas2D/knex-firebird-dialect/issues/370) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.25.4 [[0850526](https://github.com/Tomas2D/knex-firebird-dialect/commit/0850526fcc195f04b95472b89bb8df5ac96b207e)]
-  Bump @babel/runtime from 7.25.0 to 7.25.4 [[9a2b8e6](https://github.com/Tomas2D/knex-firebird-dialect/commit/9a2b8e69c319395b2dcc2aebd06bdee6c7992d6e)]
-  Merge pull request [#365](https://github.com/Tomas2D/knex-firebird-dialect/issues/365) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.8.0 [[ae1663d](https://github.com/Tomas2D/knex-firebird-dialect/commit/ae1663d177ec40b9711edc8990b16ec2e253b74c)]
-  Merge pull request [#366](https://github.com/Tomas2D/knex-firebird-dialect/issues/366) from Tomas2D/dependabot/npm_and_yarn/eslint-9.9.0 [[fe456d1](https://github.com/Tomas2D/knex-firebird-dialect/commit/fe456d16b1a7538a9a550b8641702fe188aa740a)]
-  Bump eslint from 9.8.0 to 9.9.0 [[6db4e5d](https://github.com/Tomas2D/knex-firebird-dialect/commit/6db4e5d53bd490221a25ad2bb45bd64ae9088561)]
-  Bump eslint-plugin-jest from 28.6.0 to 28.8.0 [[5b682c2](https://github.com/Tomas2D/knex-firebird-dialect/commit/5b682c2e4824b16f4a88854b095db01735d27109)]
-  Merge pull request [#362](https://github.com/Tomas2D/knex-firebird-dialect/issues/362) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.25.2 [[b20ad8c](https://github.com/Tomas2D/knex-firebird-dialect/commit/b20ad8c7b0eeaed92f077334fe4019fab3839f62)]
-  Merge pull request [#363](https://github.com/Tomas2D/knex-firebird-dialect/issues/363) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.25.3 [[eba66e3](https://github.com/Tomas2D/knex-firebird-dialect/commit/eba66e324b54d1a72d5b1ea3620a3b34be3ebb81)]
-  Bump @babel/preset-env from 7.25.2 to 7.25.3 [[32f4cd9](https://github.com/Tomas2D/knex-firebird-dialect/commit/32f4cd93ef7ac14317e351ff789a599d8a14e649)]
-  Bump @babel/core from 7.24.9 to 7.25.2 [[2847653](https://github.com/Tomas2D/knex-firebird-dialect/commit/2847653b351a977d7bc0526ed30ad6b33d216a1a)]
-  Merge pull request [#356](https://github.com/Tomas2D/knex-firebird-dialect/issues/356) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.25.0 [[60be040](https://github.com/Tomas2D/knex-firebird-dialect/commit/60be040545ddc459dbe19b8467f7b15f66a11682)]
-  Merge pull request [#358](https://github.com/Tomas2D/knex-firebird-dialect/issues/358) from Tomas2D/dependabot/npm_and_yarn/eslint-9.8.0 [[61fb6ef](https://github.com/Tomas2D/knex-firebird-dialect/commit/61fb6ef93e5bc0f6d196ae423527b37ec0f79d87)]
-  Merge pull request [#360](https://github.com/Tomas2D/knex-firebird-dialect/issues/360) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.4 [[9418505](https://github.com/Tomas2D/knex-firebird-dialect/commit/94185059f2f6b4c07394896395372b6dcb4d62de)]
-  Merge pull request [#355](https://github.com/Tomas2D/knex-firebird-dialect/issues/355) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.25.1 [[68d01d5](https://github.com/Tomas2D/knex-firebird-dialect/commit/68d01d50c117a4e715ae97012223edb7e2bf1c65)]
-  Merge pull request [#361](https://github.com/Tomas2D/knex-firebird-dialect/issues/361) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.25.2 [[280f9d3](https://github.com/Tomas2D/knex-firebird-dialect/commit/280f9d3dc0bead75fb0e6e307c8fc31cd087aae2)]
-  Bump eslint from 9.7.0 to 9.8.0 [[4482ece](https://github.com/Tomas2D/knex-firebird-dialect/commit/4482ecec989e1b9efae190df0fe3d93aad35eaea)]
-  Bump @babel/preset-env from 7.24.8 to 7.25.2 [[25cbe33](https://github.com/Tomas2D/knex-firebird-dialect/commit/25cbe334b3e83a054fab0ab4c95d138a5cc8dfa5)]
-  Bump husky from 9.1.2 to 9.1.4 [[44d9240](https://github.com/Tomas2D/knex-firebird-dialect/commit/44d92402941b3c37106fabde2c8c740a5cb1228f)]
-  Bump @babel/runtime from 7.24.8 to 7.25.0 [[980bee0](https://github.com/Tomas2D/knex-firebird-dialect/commit/980bee0607fef091fb357078c2566750c2ca62d4)]
-  Bump @babel/eslint-parser from 7.24.8 to 7.25.1 [[043c23c](https://github.com/Tomas2D/knex-firebird-dialect/commit/043c23cf8d307c5a888a1df69ac5ed556875c5fc)]
-  Merge pull request [#354](https://github.com/Tomas2D/knex-firebird-dialect/issues/354) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.2 [[3c9686d](https://github.com/Tomas2D/knex-firebird-dialect/commit/3c9686d4567cc1441c9347a05d2e37aa91007a2c)]
-  Bump husky from 9.1.1 to 9.1.2 [[23e6709](https://github.com/Tomas2D/knex-firebird-dialect/commit/23e6709c1250f936361b9bf19a34b33c845aa72e)]
-  Merge pull request [#353](https://github.com/Tomas2D/knex-firebird-dialect/issues/353) from Tomas2D/dependabot/npm_and_yarn/husky-9.1.1 [[e4f05a7](https://github.com/Tomas2D/knex-firebird-dialect/commit/e4f05a7001dab614fb205c7bf121c60aff71043e)]
-  Bump husky from 9.0.11 to 9.1.1 [[9a5086e](https://github.com/Tomas2D/knex-firebird-dialect/commit/9a5086e0da7a64dd63556bf8fabd2f77a42c7ef4)]
-  Merge pull request [#344](https://github.com/Tomas2D/knex-firebird-dialect/issues/344) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.24.8 [[ffd1dc2](https://github.com/Tomas2D/knex-firebird-dialect/commit/ffd1dc23dd3e45df58a643ef64aa3a949aa6ec9f)]
-  Merge pull request [#350](https://github.com/Tomas2D/knex-firebird-dialect/issues/350) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.9 [[31769fe](https://github.com/Tomas2D/knex-firebird-dialect/commit/31769fe1724120379421be18529bae31846e9376)]
-  Bump @babel/core from 7.24.8 to 7.24.9 [[645cac4](https://github.com/Tomas2D/knex-firebird-dialect/commit/645cac4c419c115a59ee2fc421309c91008cbd71)]
-  Merge pull request [#348](https://github.com/Tomas2D/knex-firebird-dialect/issues/348) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.8 [[3c54d67](https://github.com/Tomas2D/knex-firebird-dialect/commit/3c54d67ae140d0882f58d46272ed90f81cc2cf39)]
-  Merge pull request [#349](https://github.com/Tomas2D/knex-firebird-dialect/issues/349) from Tomas2D/dependabot/npm_and_yarn/eslint-9.7.0 [[c4a49ca](https://github.com/Tomas2D/knex-firebird-dialect/commit/c4a49ca362251032f3212f2877046ab402ce7a0d)]
-  Bump @babel/preset-env from 7.24.7 to 7.24.8 [[4131d84](https://github.com/Tomas2D/knex-firebird-dialect/commit/4131d842203790ffcd22524b35ed6cc68c3f8e90)]
-  Bump eslint from 9.6.0 to 9.7.0 [[95444f5](https://github.com/Tomas2D/knex-firebird-dialect/commit/95444f552530ee6c6b8a38ec09a8d9e4bd021714)]
-  Bump @babel/core from 7.24.7 to 7.24.8 [[9839b24](https://github.com/Tomas2D/knex-firebird-dialect/commit/9839b2461bb61763412b09fd2b4b148c04272ab1)]
-  Merge pull request [#345](https://github.com/Tomas2D/knex-firebird-dialect/issues/345) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.24.8 [[fd9499c](https://github.com/Tomas2D/knex-firebird-dialect/commit/fd9499cb7a8b5d6f279b933ed6cba25b4e6592f3)]
-  Merge pull request [#346](https://github.com/Tomas2D/knex-firebird-dialect/issues/346) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.24.8 [[024cd38](https://github.com/Tomas2D/knex-firebird-dialect/commit/024cd38601c32c48d3ad99570a9e18342a3c0fc7)]
-  Merge pull request [#343](https://github.com/Tomas2D/knex-firebird-dialect/issues/343) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.24.8 [[350ca46](https://github.com/Tomas2D/knex-firebird-dialect/commit/350ca46f146d5ec86012c41b05d6afb95ff08155)]
-  Merge pull request [#347](https://github.com/Tomas2D/knex-firebird-dialect/issues/347) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.24.8 [[5b3d89e](https://github.com/Tomas2D/knex-firebird-dialect/commit/5b3d89ed12105939ba6757bddc7cdb395b8c150c)]
-  Bump @babel/runtime from 7.24.7 to 7.24.8 [[1706d57](https://github.com/Tomas2D/knex-firebird-dialect/commit/1706d576f9feca3485f9d03922fbcfe98815a28c)]
-  Bump @babel/cli from 7.24.7 to 7.24.8 [[77832ed](https://github.com/Tomas2D/knex-firebird-dialect/commit/77832edd597c846e4580faffed130c114945dc77)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.24.7 to 7.24.8 [[4901822](https://github.com/Tomas2D/knex-firebird-dialect/commit/4901822023ca618f1e8b119d2cbecaefe10190ca)]
-  Bump @babel/eslint-parser from 7.24.7 to 7.24.8 [[01ff3fa](https://github.com/Tomas2D/knex-firebird-dialect/commit/01ff3fa49a46c840b73eae7b632eac488649a319)]
-  Merge pull request [#342](https://github.com/Tomas2D/knex-firebird-dialect/issues/342) from Tomas2D/dependabot/npm_and_yarn/eslint-9.6.0 [[55b9929](https://github.com/Tomas2D/knex-firebird-dialect/commit/55b9929fbe3c6f846dcbea764bad7582db872cc9)]
-  Bump eslint from 9.5.0 to 9.6.0 [[95b3a98](https://github.com/Tomas2D/knex-firebird-dialect/commit/95b3a982824f94edcf7c62106fa5570b0fc0ae63)]
-  Merge pull request [#341](https://github.com/Tomas2D/knex-firebird-dialect/issues/341) from Tomas2D/dependabot/npm_and_yarn/eslint-9.5.0 [[66c2246](https://github.com/Tomas2D/knex-firebird-dialect/commit/66c2246548cafb3cc05ebc7b4d2abb5a5a95e055)]
-  Bump eslint from 9.4.0 to 9.5.0 [[104d189](https://github.com/Tomas2D/knex-firebird-dialect/commit/104d189297f23428724d59c2907c269a1332c901)]
-  Merge pull request [#338](https://github.com/Tomas2D/knex-firebird-dialect/issues/338) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.24.7 [[7eafdea](https://github.com/Tomas2D/knex-firebird-dialect/commit/7eafdea1ec782f09e56a541c5302b31d9487278e)]
-  Merge pull request [#340](https://github.com/Tomas2D/knex-firebird-dialect/issues/340) from Tomas2D/dependabot/npm_and_yarn/braces-3.0.3 [[b176917](https://github.com/Tomas2D/knex-firebird-dialect/commit/b1769179ba29446798ee341e79a167a38c314e49)]
-  Merge pull request [#339](https://github.com/Tomas2D/knex-firebird-dialect/issues/339) from Tomas2D/dependabot/npm_and_yarn/node-firebird-driver-native-3.2.0 [[ca240b2](https://github.com/Tomas2D/knex-firebird-dialect/commit/ca240b2ed7b79b9dc7cdcd3166a2c7e29ed969b4)]
-  Bump braces from 3.0.2 to 3.0.3 [[74f7622](https://github.com/Tomas2D/knex-firebird-dialect/commit/74f76228d6a42f40b5231fe17fc3c901861c7ca8)]
-  Bump node-firebird-driver-native from 3.1.0 to 3.2.0 [[39675c8](https://github.com/Tomas2D/knex-firebird-dialect/commit/39675c8e2a47b76117d01bd0d209b7408ef0667a)]
-  Bump @babel/plugin-transform-runtime from 7.24.6 to 7.24.7 [[4f10c0b](https://github.com/Tomas2D/knex-firebird-dialect/commit/4f10c0bfab7fcbb8e2d92dd33f6efa6cca4327b5)]
-  Merge pull request [#333](https://github.com/Tomas2D/knex-firebird-dialect/issues/333) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.24.7 [[7e054bd](https://github.com/Tomas2D/knex-firebird-dialect/commit/7e054bdb68e7b94f18ebde8c59a2e7e79f09d2d2)]
-  Merge pull request [#334](https://github.com/Tomas2D/knex-firebird-dialect/issues/334) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.24.7 [[7853c72](https://github.com/Tomas2D/knex-firebird-dialect/commit/7853c723c4a5ed4e3146b54717f23729bfa6c6bf)]
-  Merge pull request [#336](https://github.com/Tomas2D/knex-firebird-dialect/issues/336) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.6.0 [[f0e9895](https://github.com/Tomas2D/knex-firebird-dialect/commit/f0e9895a568237e49011290d6a051dab82572e9a)]
-  Merge pull request [#332](https://github.com/Tomas2D/knex-firebird-dialect/issues/332) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.24.7 [[fa8bd11](https://github.com/Tomas2D/knex-firebird-dialect/commit/fa8bd11211bb56b78c083acf7e5e82b5ac73b078)]
-  Merge pull request [#337](https://github.com/Tomas2D/knex-firebird-dialect/issues/337) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.24.7 [[bb0039d](https://github.com/Tomas2D/knex-firebird-dialect/commit/bb0039d3bb6ba609aaa3b19e5c21e5a861f22a3b)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.24.6 to 7.24.7 [[f9f3513](https://github.com/Tomas2D/knex-firebird-dialect/commit/f9f351307f77b1ecf93571079c3be10be52bb527)]
-  Bump eslint-plugin-jest from 28.5.0 to 28.6.0 [[0868c0f](https://github.com/Tomas2D/knex-firebird-dialect/commit/0868c0febcd8d3b8eaf26df179711eab4987dce2)]
-  Merge pull request [#331](https://github.com/Tomas2D/knex-firebird-dialect/issues/331) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.24.7 [[c64800f](https://github.com/Tomas2D/knex-firebird-dialect/commit/c64800f1bbb3078ac8de2c02a32d763d90e204d2)]
-  Merge pull request [#335](https://github.com/Tomas2D/knex-firebird-dialect/issues/335) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.7 [[de3e52f](https://github.com/Tomas2D/knex-firebird-dialect/commit/de3e52ff1d622b1d5a1fbc11284ee57456169fba)]
-  Bump @babel/core from 7.24.5 to 7.24.7 [[106af48](https://github.com/Tomas2D/knex-firebird-dialect/commit/106af48a3aedb1be62ec1093ae55e71ba719f4b4)]
-  Bump @babel/cli from 7.24.6 to 7.24.7 [[5f6349f](https://github.com/Tomas2D/knex-firebird-dialect/commit/5f6349f39717402b61eece6e1d3fe19ce989a121)]
-  Bump @babel/preset-env from 7.24.6 to 7.24.7 [[650ec04](https://github.com/Tomas2D/knex-firebird-dialect/commit/650ec045de15b53271cfd9d79825105e7603ad8a)]
-  Bump @babel/eslint-parser from 7.24.6 to 7.24.7 [[3765d11](https://github.com/Tomas2D/knex-firebird-dialect/commit/3765d11e61fbfb09c23cdc16dfaed868e6c001a2)]
-  Bump @babel/runtime from 7.24.6 to 7.24.7 [[8b44dd9](https://github.com/Tomas2D/knex-firebird-dialect/commit/8b44dd9942ecc9f96c25c1e261ae216e7f909f38)]
-  Merge pull request [#329](https://github.com/Tomas2D/knex-firebird-dialect/issues/329) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.24.6 [[e099a97](https://github.com/Tomas2D/knex-firebird-dialect/commit/e099a97913184c77480aac90480e76e419e8b6bd)]
-  Merge pull request [#330](https://github.com/Tomas2D/knex-firebird-dialect/issues/330) from Tomas2D/dependabot/npm_and_yarn/eslint-9.4.0 [[2302b86](https://github.com/Tomas2D/knex-firebird-dialect/commit/2302b86bca9a5663cc0c7461f7c942d035dc8c21)]
-  Bump @babel/plugin-transform-runtime from 7.24.3 to 7.24.6 [[197a887](https://github.com/Tomas2D/knex-firebird-dialect/commit/197a887ef70da27764b0ea34cee3ae44f5743333)]
-  Bump eslint from 8.57.0 to 9.4.0 [[7fe86ad](https://github.com/Tomas2D/knex-firebird-dialect/commit/7fe86add855c25fc04789feb3de401fdcd442bbc)]
-  Merge pull request [#324](https://github.com/Tomas2D/knex-firebird-dialect/issues/324) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.24.6 [[1d59354](https://github.com/Tomas2D/knex-firebird-dialect/commit/1d593546fdec2fcf89b5e7ec7f5aac2a7515974a)]
-  Merge pull request [#326](https://github.com/Tomas2D/knex-firebird-dialect/issues/326) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.24.6 [[5aedad1](https://github.com/Tomas2D/knex-firebird-dialect/commit/5aedad1887f7eec6066f7a45b83aa7818902f5e7)]
-  Merge pull request [#325](https://github.com/Tomas2D/knex-firebird-dialect/issues/325) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.24.6 [[6a03d07](https://github.com/Tomas2D/knex-firebird-dialect/commit/6a03d07d28567482a0e34f5d67822220080e36f7)]
-  Merge pull request [#327](https://github.com/Tomas2D/knex-firebird-dialect/issues/327) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.24.6 [[81c1ed6](https://github.com/Tomas2D/knex-firebird-dialect/commit/81c1ed6289ea87c136ac9d31d461e1d53b3ced28)]
-  Bump @babel/runtime from 7.24.4 to 7.24.6 [[c64653f](https://github.com/Tomas2D/knex-firebird-dialect/commit/c64653f5556776f13c8c322d9afb7dcccd8e7eb4)]
-  Bump @babel/eslint-parser from 7.24.1 to 7.24.6 [[256bed7](https://github.com/Tomas2D/knex-firebird-dialect/commit/256bed7415e38c6e8d809211db87f6d5522281c1)]
-  Bump @babel/preset-env from 7.24.4 to 7.24.6 [[1fda1d9](https://github.com/Tomas2D/knex-firebird-dialect/commit/1fda1d978a67f35b6a4d88830efeeb855e0e4760)]
-  Bump @babel/cli from 7.24.1 to 7.24.6 [[822ec78](https://github.com/Tomas2D/knex-firebird-dialect/commit/822ec781a7f77e84e52a192d40982dcfe33cfe61)]
-  Merge pull request [#321](https://github.com/Tomas2D/knex-firebird-dialect/issues/321) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.5 [[2779ada](https://github.com/Tomas2D/knex-firebird-dialect/commit/2779adab8a4f7e28842ed371adeac1c43ddd91df)]
-  Bump @babel/core from 7.24.4 to 7.24.5 [[61f33ab](https://github.com/Tomas2D/knex-firebird-dialect/commit/61f33abb183e4cfe6d227817e1bf600c028ffab0)]
-  Merge pull request [#319](https://github.com/Tomas2D/knex-firebird-dialect/issues/319) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.5.0 [[2e1921d](https://github.com/Tomas2D/knex-firebird-dialect/commit/2e1921d6fadd575068c9267022675b53d1c82e8d)]
-  Bump eslint-plugin-jest from 28.2.0 to 28.5.0 [[48573c5](https://github.com/Tomas2D/knex-firebird-dialect/commit/48573c5920dff7bad0f944817f51df5fcadb2d1f)]
-  Merge pull request [#308](https://github.com/Tomas2D/knex-firebird-dialect/issues/308) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.4 [[3cdf457](https://github.com/Tomas2D/knex-firebird-dialect/commit/3cdf4579c897cdecd140ee91c0ebcae9be89dc84)]
-  Merge pull request [#312](https://github.com/Tomas2D/knex-firebird-dialect/issues/312) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-28.2.0 [[9f72698](https://github.com/Tomas2D/knex-firebird-dialect/commit/9f726982bd1ef842ee69e8138b3864e1bf5eb020)]
-  Bump eslint-plugin-jest from 27.9.0 to 28.2.0 [[c464357](https://github.com/Tomas2D/knex-firebird-dialect/commit/c464357a93ff8aa08a8f9efbff7d2d6463929a9f)]
-  Merge pull request [#309](https://github.com/Tomas2D/knex-firebird-dialect/issues/309) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.24.4 [[bc904a4](https://github.com/Tomas2D/knex-firebird-dialect/commit/bc904a445a6c0b7b4ddcb5bc9900dc625f30c0ba)]
-  Merge pull request [#310](https://github.com/Tomas2D/knex-firebird-dialect/issues/310) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.24.4 [[f111b55](https://github.com/Tomas2D/knex-firebird-dialect/commit/f111b555135a7669ca0d134677a215ac6b1e1493)]
-  Bump @babel/core from 7.24.3 to 7.24.4 [[9323780](https://github.com/Tomas2D/knex-firebird-dialect/commit/93237808c5eb203be9f2c2ce73ca3ad814660c93)]
-  Bump @babel/runtime from 7.24.1 to 7.24.4 [[422b2f4](https://github.com/Tomas2D/knex-firebird-dialect/commit/422b2f4528e4e1be6404463d9043c11e5dbddbbb)]
-  Bump @babel/preset-env from 7.24.3 to 7.24.4 [[6a45066](https://github.com/Tomas2D/knex-firebird-dialect/commit/6a4506668f22d98fb80cd3945743f8ac02d9c451)]
-  Merge pull request [#307](https://github.com/Tomas2D/knex-firebird-dialect/issues/307) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.11 [[0e079b7](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e079b7e671258e5bb556e4fde8b4a09dbe4cdc2)]
-  Bump husky from 8.0.3 to 9.0.11 [[af462bf](https://github.com/Tomas2D/knex-firebird-dialect/commit/af462bf4d097f8c9f6f8286413cb6af002c860cd)]


<a name="2.0.2"></a>
## 2.0.2 (2024-03-31)

### Fixed

- 🐛 Destroy the connection in case of a network failure [[e6689be](https://github.com/Tomas2D/knex-firebird-dialect/commit/e6689be555dd9776b5819f16c84999a839ab5dc9)]

### Miscellaneous

-  Bump @babel/core from 7.24.0 to 7.24.3 [[8504120](https://github.com/Tomas2D/knex-firebird-dialect/commit/8504120dd126c399616dec45cde374afe9fe89b1)]
-  Bump @babel/plugin-transform-runtime from 7.24.0 to 7.24.3 [[c72b538](https://github.com/Tomas2D/knex-firebird-dialect/commit/c72b538a554d82406dd44910bc70bf4b91cb840d)]
-  Bump @babel/runtime from 7.24.0 to 7.24.1 [[f3037b7](https://github.com/Tomas2D/knex-firebird-dialect/commit/f3037b76d076776ef2a9ee633e27d6a18b79a00e)]
-  Bump @babel/preset-env from 7.24.0 to 7.24.3 [[e6013e3](https://github.com/Tomas2D/knex-firebird-dialect/commit/e6013e3e5d9268cb160e2e625c1bc19e973f7fd3)]
-  Merge pull request [#297](https://github.com/Tomas2D/knex-firebird-dialect/issues/297) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.11 [[4b21de2](https://github.com/Tomas2D/knex-firebird-dialect/commit/4b21de2ecc221e55be24fffcca11f5c41c359b3c)]
-  Merge pull request [#301](https://github.com/Tomas2D/knex-firebird-dialect/issues/301) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.24.1 [[7b80d08](https://github.com/Tomas2D/knex-firebird-dialect/commit/7b80d08d724dcef3f6bd270fe9348087bd362823)]
-  Bump @babel/cli from 7.23.9 to 7.24.1 [[be4158d](https://github.com/Tomas2D/knex-firebird-dialect/commit/be4158de5e5b23ca5b9ca560aacde6a9e6f5bc49)]
-  Bump husky from 8.0.3 to 9.0.11 [[f1ba116](https://github.com/Tomas2D/knex-firebird-dialect/commit/f1ba1163b3c060b8936e862db2dafe2c46659706)]
- 🏗️ Switch from yarn to npm [[621f19c](https://github.com/Tomas2D/knex-firebird-dialect/commit/621f19ceb5780cf21b01752206c865ae5324a002)]
- ⬇️ Husky 8.x [[4801888](https://github.com/Tomas2D/knex-firebird-dialect/commit/480188853d56d107c0235d805b3d0a9818058bbb)]


<a name="2.0.1"></a>
## 2.0.1 (2024-03-02)

### Changed

- 💬 Update README [[14aedd2](https://github.com/Tomas2D/knex-firebird-dialect/commit/14aedd2bbdda91d40c5361ed2dbf2c671cee55ca)]

### Miscellaneous

-  Merge pull request [#293](https://github.com/Tomas2D/knex-firebird-dialect/issues/293) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.24.0 [[02ea639](https://github.com/Tomas2D/knex-firebird-dialect/commit/02ea639386ca01904842209c8e99f22c0d7d40c8)]
-  Merge pull request [#294](https://github.com/Tomas2D/knex-firebird-dialect/issues/294) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.24.0 [[d9d681a](https://github.com/Tomas2D/knex-firebird-dialect/commit/d9d681a5bf6653534770c53e9463878abb75187f)]
-  Merge pull request [#295](https://github.com/Tomas2D/knex-firebird-dialect/issues/295) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.24.0 [[085e2f0](https://github.com/Tomas2D/knex-firebird-dialect/commit/085e2f0aa33585667f7aa9a74f2f1cffb6fcd2db)]
-  Merge pull request [#292](https://github.com/Tomas2D/knex-firebird-dialect/issues/292) from Tomas2D/dependabot/npm_and_yarn/eslint-8.57.0 [[9e424f2](https://github.com/Tomas2D/knex-firebird-dialect/commit/9e424f2c33d7f33d503d3ee50cd32606b62d3387)]
-  Merge pull request [#296](https://github.com/Tomas2D/knex-firebird-dialect/issues/296) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.24.0 [[a8c8eef](https://github.com/Tomas2D/knex-firebird-dialect/commit/a8c8eefae0c0cff2f62c8986f8078adebb990343)]
-  Bump @babel/runtime from 7.23.9 to 7.24.0 [[083a120](https://github.com/Tomas2D/knex-firebird-dialect/commit/083a120a362d043c89085efd7c371293ade4073f)]
-  Bump @babel/plugin-transform-runtime from 7.23.9 to 7.24.0 [[620df5f](https://github.com/Tomas2D/knex-firebird-dialect/commit/620df5f2ba25c500611f1fe7b9971b34e06a2e40)]
-  Bump @babel/core from 7.23.9 to 7.24.0 [[c7307c1](https://github.com/Tomas2D/knex-firebird-dialect/commit/c7307c18dcdbb002f6a668ffbf3c413111af6a48)]
-  Bump @babel/preset-env from 7.23.9 to 7.24.0 [[03d114e](https://github.com/Tomas2D/knex-firebird-dialect/commit/03d114ed65f3a45311fb705de6100f1ee3a127b4)]
-  Bump eslint from 8.56.0 to 8.57.0 [[c6e1b30](https://github.com/Tomas2D/knex-firebird-dialect/commit/c6e1b307fcad7248b4d2126ac0573f74de823e0d)]
-  Merge pull request [#291](https://github.com/Tomas2D/knex-firebird-dialect/issues/291) from Tomas2D/dependabot/npm_and_yarn/ip-2.0.1 [[7dc4b3a](https://github.com/Tomas2D/knex-firebird-dialect/commit/7dc4b3af95e146921d5c4321cb4b300c8729890e)]
-  Merge pull request [#290](https://github.com/Tomas2D/knex-firebird-dialect/issues/290) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.9.0 [[f6180b9](https://github.com/Tomas2D/knex-firebird-dialect/commit/f6180b9cf03bb41c2564be1780ded69fb3c4cef4)]
-  Bump ip from 2.0.0 to 2.0.1 [[1db140d](https://github.com/Tomas2D/knex-firebird-dialect/commit/1db140d370de2c93db09637a435a9be5728ab461)]
-  Bump eslint-plugin-jest from 27.8.0 to 27.9.0 [[b4b4a65](https://github.com/Tomas2D/knex-firebird-dialect/commit/b4b4a65da216059874a541ddbe00f7499efd7bdf)]
-  Merge pull request [#288](https://github.com/Tomas2D/knex-firebird-dialect/issues/288) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.8.0 [[af554da](https://github.com/Tomas2D/knex-firebird-dialect/commit/af554da46988bd9d9f4b24e05a645097bb76617c)]
-  Merge pull request [#289](https://github.com/Tomas2D/knex-firebird-dialect/issues/289) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.11 [[3559095](https://github.com/Tomas2D/knex-firebird-dialect/commit/355909501b5900b1c698fdb6d05c3be5e6a2a5e7)]
-  Bump husky from 9.0.10 to 9.0.11 [[667b270](https://github.com/Tomas2D/knex-firebird-dialect/commit/667b270834b5e9667a1c718f54a9a5ac4a82cb43)]
-  Bump eslint-plugin-jest from 27.6.3 to 27.8.0 [[edf09a7](https://github.com/Tomas2D/knex-firebird-dialect/commit/edf09a74a9834e1928bd551205f3cb060af91efa)]
-  Merge pull request [#286](https://github.com/Tomas2D/knex-firebird-dialect/issues/286) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.23.10 [[ddda956](https://github.com/Tomas2D/knex-firebird-dialect/commit/ddda956c3c2ec625dba3b098714644531a7d69b6)]
-  Merge pull request [#287](https://github.com/Tomas2D/knex-firebird-dialect/issues/287) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.10 [[f65a9b2](https://github.com/Tomas2D/knex-firebird-dialect/commit/f65a9b28257f714f84d506cdce456a8cf3ea12dd)]
-  Bump husky from 9.0.7 to 9.0.10 [[db60fb4](https://github.com/Tomas2D/knex-firebird-dialect/commit/db60fb4acbe071d2bf83ba3d488ce8b6f53a5bda)]
-  Bump @babel/eslint-parser from 7.23.9 to 7.23.10 [[256b4e2](https://github.com/Tomas2D/knex-firebird-dialect/commit/256b4e2848c41144efe616dea027dda02aad75b1)]
-  Merge pull request [#285](https://github.com/Tomas2D/knex-firebird-dialect/issues/285) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.7 [[23b84a8](https://github.com/Tomas2D/knex-firebird-dialect/commit/23b84a88936f2f64c845f23f70e1a2bf4823c963)]
-  Bump husky from 9.0.6 to 9.0.7 [[8db613d](https://github.com/Tomas2D/knex-firebird-dialect/commit/8db613d83e40b5bd9d908c7ef7750cd24f05b72a)]
-  Merge pull request [#283](https://github.com/Tomas2D/knex-firebird-dialect/issues/283) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.23.9 [[a76f308](https://github.com/Tomas2D/knex-firebird-dialect/commit/a76f308cf2d15f12b15c0d9d9fa31c28dc932343)]
-  Merge pull request [#284](https://github.com/Tomas2D/knex-firebird-dialect/issues/284) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.9 [[1a4e989](https://github.com/Tomas2D/knex-firebird-dialect/commit/1a4e98916fb3e44eaf802044eaaa342e8483f239)]
-  Bump @babel/preset-env from 7.23.8 to 7.23.9 [[0645fc1](https://github.com/Tomas2D/knex-firebird-dialect/commit/0645fc15c17047796ab05397d4acfdec173377bc)]
-  Bump @babel/eslint-parser from 7.23.3 to 7.23.9 [[52269d4](https://github.com/Tomas2D/knex-firebird-dialect/commit/52269d422975f1a90ec1ef451dab24125443cfc9)]
-  Merge pull request [#279](https://github.com/Tomas2D/knex-firebird-dialect/issues/279) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.9 [[cf04dc7](https://github.com/Tomas2D/knex-firebird-dialect/commit/cf04dc7521edaf7831ae992b18c4d547ce5c9b1a)]
-  Merge pull request [#280](https://github.com/Tomas2D/knex-firebird-dialect/issues/280) from Tomas2D/dependabot/npm_and_yarn/husky-9.0.6 [[4c83967](https://github.com/Tomas2D/knex-firebird-dialect/commit/4c8396732a4338ce3fccd9319b72d38390f4565a)]
-  Merge pull request [#281](https://github.com/Tomas2D/knex-firebird-dialect/issues/281) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.9 [[a838c31](https://github.com/Tomas2D/knex-firebird-dialect/commit/a838c31a32ee5f49a12f376c04fd03b4fb33868f)]
-  Merge pull request [#278](https://github.com/Tomas2D/knex-firebird-dialect/issues/278) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.9 [[31080f7](https://github.com/Tomas2D/knex-firebird-dialect/commit/31080f7635472b2fc25a55581df1ba7709ef68bd)]
-  Merge pull request [#282](https://github.com/Tomas2D/knex-firebird-dialect/issues/282) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.23.9 [[4e19dd1](https://github.com/Tomas2D/knex-firebird-dialect/commit/4e19dd1a331384aa9bcd4096cb61adede0ba42bd)]
-  Bump @babel/cli from 7.23.4 to 7.23.9 [[dfe76bb](https://github.com/Tomas2D/knex-firebird-dialect/commit/dfe76bb749b5d4a1eeb68b3a1a1236985c8ca12a)]
-  Bump @babel/runtime from 7.23.8 to 7.23.9 [[b5e135e](https://github.com/Tomas2D/knex-firebird-dialect/commit/b5e135e5260fb904950c36f8f5bdd7ce03b75d2e)]
-  Bump husky from 8.0.3 to 9.0.6 [[331e495](https://github.com/Tomas2D/knex-firebird-dialect/commit/331e49559059efe460f5cf967c1ae07c98d7ecff)]
-  Bump @babel/core from 7.23.7 to 7.23.9 [[6a0014b](https://github.com/Tomas2D/knex-firebird-dialect/commit/6a0014b53ab697a915fec1f9893e74f2e66dd057)]
-  Bump @babel/plugin-transform-runtime from 7.23.7 to 7.23.9 [[7e0acc8](https://github.com/Tomas2D/knex-firebird-dialect/commit/7e0acc8289781ff91cb154b64ba12f49faa1d320)]
-  Merge pull request [#277](https://github.com/Tomas2D/knex-firebird-dialect/issues/277) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.6.3 [[629a2d1](https://github.com/Tomas2D/knex-firebird-dialect/commit/629a2d1e61c5709b72970b480af3a391c5e6b045)]
-  Bump eslint-plugin-jest from 27.6.2 to 27.6.3 [[7052b31](https://github.com/Tomas2D/knex-firebird-dialect/commit/7052b312bae76391da44fc7de6bd37575a2b8729)]
-  Merge pull request [#276](https://github.com/Tomas2D/knex-firebird-dialect/issues/276) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.6.2 [[57ee9ba](https://github.com/Tomas2D/knex-firebird-dialect/commit/57ee9baf40940c30decff48a5d9ea2e7c84ea163)]
-  Bump eslint-plugin-jest from 27.6.1 to 27.6.2 [[3502b81](https://github.com/Tomas2D/knex-firebird-dialect/commit/3502b8194540479de463b6e69ad1c760fea4166d)]
-  Merge pull request [#274](https://github.com/Tomas2D/knex-firebird-dialect/issues/274) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.8 [[c947a7a](https://github.com/Tomas2D/knex-firebird-dialect/commit/c947a7ab97360be51e0cee9b4907370fcf1f32b0)]
-  Merge pull request [#275](https://github.com/Tomas2D/knex-firebird-dialect/issues/275) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.8 [[aca9f7c](https://github.com/Tomas2D/knex-firebird-dialect/commit/aca9f7cbf6864d465da8685aa2e6abeca3d1d02e)]
-  Bump @babel/preset-env from 7.23.7 to 7.23.8 [[69146b0](https://github.com/Tomas2D/knex-firebird-dialect/commit/69146b0d0e039e72d43dccddde3445b2a8bf84d1)]
-  Bump @babel/runtime from 7.23.7 to 7.23.8 [[caf609a](https://github.com/Tomas2D/knex-firebird-dialect/commit/caf609a1a35298ee4387755c8453f7293e05e087)]
-  Merge pull request [#270](https://github.com/Tomas2D/knex-firebird-dialect/issues/270) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.7 [[5d01a7b](https://github.com/Tomas2D/knex-firebird-dialect/commit/5d01a7bf33473e188fa212678eda985f0f9d495d)]
-  Merge pull request [#271](https://github.com/Tomas2D/knex-firebird-dialect/issues/271) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.7 [[9835017](https://github.com/Tomas2D/knex-firebird-dialect/commit/9835017a323a2d4cf887c98c0b49e1ebeec61007)]
-  Merge pull request [#273](https://github.com/Tomas2D/knex-firebird-dialect/issues/273) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.6.1 [[11e5bd9](https://github.com/Tomas2D/knex-firebird-dialect/commit/11e5bd9a586f7b686a17ac9a29e7204a51cb35f7)]
-  Bump eslint-plugin-jest from 27.6.0 to 27.6.1 [[6b9466d](https://github.com/Tomas2D/knex-firebird-dialect/commit/6b9466dc7bb672ccdbff263788f3d5e61b7fa37c)]
-  Merge pull request [#269](https://github.com/Tomas2D/knex-firebird-dialect/issues/269) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.7 [[db1ffae](https://github.com/Tomas2D/knex-firebird-dialect/commit/db1ffaeb27c5ca8d7c64f1615e6dfe03f708f528)]
-  Merge pull request [#272](https://github.com/Tomas2D/knex-firebird-dialect/issues/272) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.7 [[9c5f43b](https://github.com/Tomas2D/knex-firebird-dialect/commit/9c5f43bf9453addb7ac7200189a4905ab0634f01)]
-  Bump @babel/preset-env from 7.23.6 to 7.23.7 [[fb68065](https://github.com/Tomas2D/knex-firebird-dialect/commit/fb68065a0f83a87e151bc57ace736e3696f8da8c)]
-  Bump @babel/core from 7.23.6 to 7.23.7 [[08c0e75](https://github.com/Tomas2D/knex-firebird-dialect/commit/08c0e75340b7973b1d0e566a5f4e1e2b41acf1f9)]
-  Bump @babel/runtime from 7.23.6 to 7.23.7 [[67dc45d](https://github.com/Tomas2D/knex-firebird-dialect/commit/67dc45dc44b6eb9f197a07dd559ee1eb21542962)]
-  Bump @babel/plugin-transform-runtime from 7.23.6 to 7.23.7 [[4d979c6](https://github.com/Tomas2D/knex-firebird-dialect/commit/4d979c6d72a6440b3cd25cc796618e583fed3b7e)]
-  Merge pull request [#268](https://github.com/Tomas2D/knex-firebird-dialect/issues/268) from Tomas2D/dependabot/npm_and_yarn/eslint-8.56.0 [[d3bd206](https://github.com/Tomas2D/knex-firebird-dialect/commit/d3bd206f3bfb98f7628df69c7f302bab1df4baee)]
-  Bump eslint from 8.55.0 to 8.56.0 [[0e20686](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e2068653abba877e2951f53c52de98eff39bdf4)]
-  Merge pull request [#265](https://github.com/Tomas2D/knex-firebird-dialect/issues/265) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.6 [[2ee9418](https://github.com/Tomas2D/knex-firebird-dialect/commit/2ee9418e18a3e0bdc8cadd7abd765ed60c6e4c22)]
-  Merge pull request [#266](https://github.com/Tomas2D/knex-firebird-dialect/issues/266) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.6 [[9276174](https://github.com/Tomas2D/knex-firebird-dialect/commit/9276174e59bc690e265725e7f490af781c8416eb)]
-  Merge pull request [#264](https://github.com/Tomas2D/knex-firebird-dialect/issues/264) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.6 [[8a9d41a](https://github.com/Tomas2D/knex-firebird-dialect/commit/8a9d41ae56c9ddc61c9ae8e02431dcebd60c11ea)]
-  Merge pull request [#267](https://github.com/Tomas2D/knex-firebird-dialect/issues/267) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.6 [[7693d6d](https://github.com/Tomas2D/knex-firebird-dialect/commit/7693d6d873a202f9dccdaf104fb3ae42d4d0f72b)]
-  Bump @babel/core from 7.23.5 to 7.23.6 [[1446846](https://github.com/Tomas2D/knex-firebird-dialect/commit/1446846341583c51e5f88bf0415306cf033d7a08)]
-  Bump @babel/runtime from 7.23.5 to 7.23.6 [[12d1f5b](https://github.com/Tomas2D/knex-firebird-dialect/commit/12d1f5bf067d0b5e92c874f43c7bb10e096ae5af)]
-  Bump @babel/preset-env from 7.23.5 to 7.23.6 [[73e1e2c](https://github.com/Tomas2D/knex-firebird-dialect/commit/73e1e2cab28792f568dd6ab20e8d69822cb7145a)]
-  Bump @babel/plugin-transform-runtime from 7.23.4 to 7.23.6 [[1c92835](https://github.com/Tomas2D/knex-firebird-dialect/commit/1c928357412a623dbb30c250f7b548f16663b001)]
-  Merge pull request [#263](https://github.com/Tomas2D/knex-firebird-dialect/issues/263) from Tomas2D/dependabot/npm_and_yarn/knex-3.1.0 [[30cbe2f](https://github.com/Tomas2D/knex-firebird-dialect/commit/30cbe2fe1a37821152a288b54d9fbfb776521ae6)]
-  Bump knex from 3.0.1 to 3.1.0 [[d59f681](https://github.com/Tomas2D/knex-firebird-dialect/commit/d59f68106636e398b792d3f26ef34982b54d346b)]
-  Merge pull request [#260](https://github.com/Tomas2D/knex-firebird-dialect/issues/260) from Tomas2D/dependabot/npm_and_yarn/eslint-config-prettier-9.1.0 [[d529fe9](https://github.com/Tomas2D/knex-firebird-dialect/commit/d529fe9de3b41649f9c01bffd3d55c122d0793a7)]
-  Merge pull request [#261](https://github.com/Tomas2D/knex-firebird-dialect/issues/261) from Tomas2D/dependabot/npm_and_yarn/eslint-8.55.0 [[b7ade4a](https://github.com/Tomas2D/knex-firebird-dialect/commit/b7ade4a44044a390d572f59e4cfead67b88daf54)]
-  Bump eslint from 8.54.0 to 8.55.0 [[69eec7e](https://github.com/Tomas2D/knex-firebird-dialect/commit/69eec7e139abe3fc49ac1916ea96c9ccd6b5187e)]
-  Bump eslint-config-prettier from 9.0.0 to 9.1.0 [[c2e1628](https://github.com/Tomas2D/knex-firebird-dialect/commit/c2e1628e842f9c15632ef9c45af26b21a42fc1cb)]
-  Merge pull request [#257](https://github.com/Tomas2D/knex-firebird-dialect/issues/257) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.5 [[f473078](https://github.com/Tomas2D/knex-firebird-dialect/commit/f4730787a08b503de3d4c1c3c271950616bfefbf)]
-  Merge pull request [#258](https://github.com/Tomas2D/knex-firebird-dialect/issues/258) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.5 [[0779c68](https://github.com/Tomas2D/knex-firebird-dialect/commit/0779c68f4bbe8b05af2f7dade56ced6ad15209d8)]
-  Merge pull request [#259](https://github.com/Tomas2D/knex-firebird-dialect/issues/259) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.5 [[575faf5](https://github.com/Tomas2D/knex-firebird-dialect/commit/575faf572f22c2e734016b0b060ef2b7ca647aba)]
-  Bump @babel/core from 7.23.3 to 7.23.5 [[6832a22](https://github.com/Tomas2D/knex-firebird-dialect/commit/6832a2245ced1f797c3a3f6545401b946e787bc6)]
-  Bump @babel/runtime from 7.23.4 to 7.23.5 [[0a3673e](https://github.com/Tomas2D/knex-firebird-dialect/commit/0a3673eaf0502a02917032feb4f7cba92b90d713)]
-  Bump @babel/preset-env from 7.23.3 to 7.23.5 [[08c429a](https://github.com/Tomas2D/knex-firebird-dialect/commit/08c429a8bac5c3678a0dcbbffff0bdae8445bf99)]
-  Merge pull request [#254](https://github.com/Tomas2D/knex-firebird-dialect/issues/254) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.23.4 [[db15b8a](https://github.com/Tomas2D/knex-firebird-dialect/commit/db15b8a729cf9e2280ec525e4f78659af281fc58)]
-  Merge pull request [#253](https://github.com/Tomas2D/knex-firebird-dialect/issues/253) from Tomas2D/dependabot/npm_and_yarn/eslint-8.54.0 [[10361ed](https://github.com/Tomas2D/knex-firebird-dialect/commit/10361edd2845e1aab433257a85c2b04f4dd97299)]
-  Merge pull request [#255](https://github.com/Tomas2D/knex-firebird-dialect/issues/255) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.4 [[0b66a18](https://github.com/Tomas2D/knex-firebird-dialect/commit/0b66a18e837b6b649ce1db67ba1f030b7525a8e9)]
-  Merge pull request [#256](https://github.com/Tomas2D/knex-firebird-dialect/issues/256) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.4 [[73b8006](https://github.com/Tomas2D/knex-firebird-dialect/commit/73b8006f58c3f642f2fef66bcd89765a438ca904)]
-  Bump @babel/plugin-transform-runtime from 7.23.3 to 7.23.4 [[24029a8](https://github.com/Tomas2D/knex-firebird-dialect/commit/24029a85a28dd6b08d6324e541059a45fe5bbe76)]
-  Bump @babel/runtime from 7.23.2 to 7.23.4 [[ad6835c](https://github.com/Tomas2D/knex-firebird-dialect/commit/ad6835c15a1b3a36e1e35b195c202daea4846f50)]
-  Bump @babel/cli from 7.23.0 to 7.23.4 [[844a2bb](https://github.com/Tomas2D/knex-firebird-dialect/commit/844a2bbb88b1ca704844df5ad45865d443ff53ca)]
-  Bump eslint from 8.53.0 to 8.54.0 [[3624988](https://github.com/Tomas2D/knex-firebird-dialect/commit/3624988da1338464ed7268f41493bf6bc54f99d2)]


<a name="2.0.0"></a>
## 2.0.0 (2023-11-11)

### Fixed

- 🐛 Handle new database error [[765944f](https://github.com/Tomas2D/knex-firebird-dialect/commit/765944f4dad02461cdf5164e2f1fc024d9adfa68)]
- 💚 Add missing libtomcrypt1 dependency [[897c095](https://github.com/Tomas2D/knex-firebird-dialect/commit/897c0955bdadc4f2944bf7db561f49c0beeec082)]

### Miscellaneous

-  Merge pull request [#248](https://github.com/Tomas2D/knex-firebird-dialect/issues/248) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.3 [[82b3a89](https://github.com/Tomas2D/knex-firebird-dialect/commit/82b3a8913da4b7ab5b21f4c1d78f30dc23f92430)]
-  Merge pull request [#249](https://github.com/Tomas2D/knex-firebird-dialect/issues/249) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.3 [[2d39f04](https://github.com/Tomas2D/knex-firebird-dialect/commit/2d39f044beea4b580a70ef267e4b14f6629d7a5c)]
-  Merge pull request [#251](https://github.com/Tomas2D/knex-firebird-dialect/issues/251) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.23.3 [[7ba2b92](https://github.com/Tomas2D/knex-firebird-dialect/commit/7ba2b923e280c77ab4614247d1cc4c181e488e59)]
-  Merge pull request [#252](https://github.com/Tomas2D/knex-firebird-dialect/issues/252) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.3 [[865458c](https://github.com/Tomas2D/knex-firebird-dialect/commit/865458c5b58b4a437fa9dae35a28c8087b67558a)]
-  Bump @babel/core from 7.23.2 to 7.23.3 [[d6ed9b9](https://github.com/Tomas2D/knex-firebird-dialect/commit/d6ed9b997e151f810bd633445a725af998bf05fd)]
-  Bump @babel/preset-env from 7.23.2 to 7.23.3 [[3fd32f9](https://github.com/Tomas2D/knex-firebird-dialect/commit/3fd32f934d17ea66cbb75b95018ecbc7721e8f48)]
-  Bump @babel/eslint-parser from 7.22.15 to 7.23.3 [[100a4db](https://github.com/Tomas2D/knex-firebird-dialect/commit/100a4dbdd5dcb41e9596aa74d8b63bb5cdba7336)]
-  Bump @babel/plugin-transform-runtime from 7.23.2 to 7.23.3 [[cac6f55](https://github.com/Tomas2D/knex-firebird-dialect/commit/cac6f55910ff28b0d8482bd23ee557c3849f74ad)]
-  Merge pull request [#247](https://github.com/Tomas2D/knex-firebird-dialect/issues/247) from Tomas2D/dependabot/npm_and_yarn/eslint-8.53.0 [[e90eada](https://github.com/Tomas2D/knex-firebird-dialect/commit/e90eada2f1488de0bec73a1c8414524e382daacd)]
-  Bump eslint from 8.52.0 to 8.53.0 [[4485060](https://github.com/Tomas2D/knex-firebird-dialect/commit/4485060b53a96a7a950fc1077f51e23f4abfa094)]


<a name="2.0.0-alpha.4"></a>
## 2.0.0-alpha.4 (2023-11-02)

### Fixed

- 💚 Switch to latest ubuntu version [[38705fe](https://github.com/Tomas2D/knex-firebird-dialect/commit/38705fe8d758a6a53942d698298c087ddc9fc2e3)]
- 🐛 Close resultSet [[d938382](https://github.com/Tomas2D/knex-firebird-dialect/commit/d938382c1283937abe4ba763b9afe4849f3d3dec)]
- 💚 Run tests against Firebird V4 instead of V3 [[2efff44](https://github.com/Tomas2D/knex-firebird-dialect/commit/2efff444441c44c446490c6368e3a3f1a66f9b9f)]


<a name="2.0.0-alpha.3"></a>
## 2.0.0-alpha.3 (2023-10-30)

### Fixed

- 🐛 Change driver import [[89d48a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/89d48a91c6e3a2acfe5c265f946fd7383cd5df61)]


<a name="2.0.0-alpha.2"></a>
## 2.0.0-alpha.2 (2023-10-29)

### Fixed

- 🐛 Fix driver name [[d95c93c](https://github.com/Tomas2D/knex-firebird-dialect/commit/d95c93cf8af74613bd945138d1d63946503500d6)]
- 💚 Fix Ubuntu Version [[795c937](https://github.com/Tomas2D/knex-firebird-dialect/commit/795c9379a9b8a87f54805d2671bd46077add3982)]


<a name="2.0.0-alpha.1"></a>
## 2.0.0-alpha.1 (2023-10-29)

### Fixed

- 🐛 Handle connection to external database [[8e53caf](https://github.com/Tomas2D/knex-firebird-dialect/commit/8e53caf50e440be4d21d5db8593c18d7d60cc370)]

<a name="2.0.0-alpha.0"></a>
## 2.0.0-alpha.0 (2023-10-29)

### Added

- ✨ Switch from node-firebird to node-firebird-driver-native [[581d261](https://github.com/Tomas2D/knex-firebird-dialect/commit/581d26154e56d3f007b9badc2fcab9753d3682e1)]

### Miscellaneous

-  Merge pull request [#242](https://github.com/Tomas2D/knex-firebird-dialect/issues/242) from Tomas2D/dependabot/npm_and_yarn/eslint-8.52.0 [[af51cd4](https://github.com/Tomas2D/knex-firebird-dialect/commit/af51cd4287e2daf7641156bfb0928e2d6af8816b)]
-  Merge pull request [#241](https://github.com/Tomas2D/knex-firebird-dialect/issues/241) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.4.3 [[9de9016](https://github.com/Tomas2D/knex-firebird-dialect/commit/9de9016630d47938fb0ae57e4825ebf083e0f0a5)]
-  Merge pull request [#243](https://github.com/Tomas2D/knex-firebird-dialect/issues/243) from Tomas2D/dependabot/npm_and_yarn/node-firebird-1.1.8 [[326eb0a](https://github.com/Tomas2D/knex-firebird-dialect/commit/326eb0a61ed5e4c9b48f26ddf733f251ab420252)]
-  Bump eslint from 8.51.0 to 8.52.0 [[d3bb7c1](https://github.com/Tomas2D/knex-firebird-dialect/commit/d3bb7c17a45bb1cfc684c21549a81032d156f9d6)]
-  Bump node-firebird from 1.1.5 to 1.1.8 [[c731168](https://github.com/Tomas2D/knex-firebird-dialect/commit/c7311683fefae2ab19fb7ca4d7d0851bcaa1dfe3)]
-  Bump eslint-plugin-jest from 27.4.2 to 27.4.3 [[ce51141](https://github.com/Tomas2D/knex-firebird-dialect/commit/ce5114194f34206adf8292fc6efa90787e83b4bc)]
-  Merge pull request [#238](https://github.com/Tomas2D/knex-firebird-dialect/issues/238) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.2 [[571e131](https://github.com/Tomas2D/knex-firebird-dialect/commit/571e131f72da5bbaa4fb032a562b66be6621fb4e)]
-  Merge pull request [#239](https://github.com/Tomas2D/knex-firebird-dialect/issues/239) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.2 [[2a1ed69](https://github.com/Tomas2D/knex-firebird-dialect/commit/2a1ed6953ebc9f1b46cd932400dadb51515aaf4a)]
-  Merge pull request [#237](https://github.com/Tomas2D/knex-firebird-dialect/issues/237) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.23.2 [[a5dd20d](https://github.com/Tomas2D/knex-firebird-dialect/commit/a5dd20d91bae472d3aaae9001973ef9a6b9e1816)]
-  Merge pull request [#240](https://github.com/Tomas2D/knex-firebird-dialect/issues/240) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.23.2 [[eb11e08](https://github.com/Tomas2D/knex-firebird-dialect/commit/eb11e08f5d1bc95bd5fc092a907703b7da8582ef)]
-  Bump @babel/core from 7.23.0 to 7.23.2 [[a04a36d](https://github.com/Tomas2D/knex-firebird-dialect/commit/a04a36d1fa4c2305cd6f52a17c5abd7b1b93a9d7)]
-  Bump @babel/preset-env from 7.22.20 to 7.23.2 [[36a1de8](https://github.com/Tomas2D/knex-firebird-dialect/commit/36a1de8b4a4e3cf495297b50a4b1d55745cbadfd)]
-  Bump @babel/runtime from 7.23.1 to 7.23.2 [[6e2b901](https://github.com/Tomas2D/knex-firebird-dialect/commit/6e2b9019963f78d9f40d973cd5eea227e795c9d0)]
-  Bump @babel/plugin-transform-runtime from 7.22.15 to 7.23.2 [[0e54b0d](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e54b0dbb4412620c8920645262b8b8f54fa0ac5)]
-  Merge pull request [#235](https://github.com/Tomas2D/knex-firebird-dialect/issues/235) from Tomas2D/dependabot/npm_and_yarn/eslint-8.51.0 [[7d4c693](https://github.com/Tomas2D/knex-firebird-dialect/commit/7d4c6930e57e35bcdcd33259fee5f770147e0e21)]
-  Merge pull request [#236](https://github.com/Tomas2D/knex-firebird-dialect/issues/236) from Tomas2D/dependabot/npm_and_yarn/knex-3.0.1 [[bdca3e2](https://github.com/Tomas2D/knex-firebird-dialect/commit/bdca3e24d167374a5c7243609a9f7a87fb7fea2d)]
-  Bump eslint from 8.50.0 to 8.51.0 [[05a6e53](https://github.com/Tomas2D/knex-firebird-dialect/commit/05a6e536ad6f9e81a1e9c688bab2283dc15ed218)]
-  Bump knex from 2.5.1 to 3.0.1 [[489cdb1](https://github.com/Tomas2D/knex-firebird-dialect/commit/489cdb12e9727bcdbaaca63f682f5b425cc0fc16)]
-  Merge pull request [#234](https://github.com/Tomas2D/knex-firebird-dialect/issues/234) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.4.2 [[6479249](https://github.com/Tomas2D/knex-firebird-dialect/commit/6479249941d7806684499d5d6d9bcf3896e2c28f)]
-  Bump eslint-plugin-jest from 27.4.0 to 27.4.2 [[863ce0b](https://github.com/Tomas2D/knex-firebird-dialect/commit/863ce0b832d850e8d8508309ee15e8ea35d0cb50)]
-  Merge pull request [#230](https://github.com/Tomas2D/knex-firebird-dialect/issues/230) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.23.0 [[d1a55b0](https://github.com/Tomas2D/knex-firebird-dialect/commit/d1a55b0318723507cc07b3ccd89654556f1316b1)]
-  Merge pull request [#231](https://github.com/Tomas2D/knex-firebird-dialect/issues/231) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.23.0 [[c5c925e](https://github.com/Tomas2D/knex-firebird-dialect/commit/c5c925eaa0f45a7577960d67e358a510fa7d6620)]
-  Merge pull request [#232](https://github.com/Tomas2D/knex-firebird-dialect/issues/232) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.23.1 [[a3f3ad7](https://github.com/Tomas2D/knex-firebird-dialect/commit/a3f3ad7ceed28e14433ba56a0697be08888c1aa9)]
-  Merge pull request [#233](https://github.com/Tomas2D/knex-firebird-dialect/issues/233) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.23.0 [[596c757](https://github.com/Tomas2D/knex-firebird-dialect/commit/596c75749de96762a6a1e9d450f050c2bc04ad1e)]
-  Bump @babel/core from 7.22.20 to 7.23.0 [[5b87dde](https://github.com/Tomas2D/knex-firebird-dialect/commit/5b87dde5783cc44353f8a3260d8c005129764812)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.22.15 to 7.23.0 [[b178b6e](https://github.com/Tomas2D/knex-firebird-dialect/commit/b178b6e8f151a673eb339b5c433d3b81d9ed5860)]
-  Bump @babel/runtime from 7.22.15 to 7.23.1 [[f8ad453](https://github.com/Tomas2D/knex-firebird-dialect/commit/f8ad453d5af14a4a47d02df5d155d21e2dc4745a)]
-  Bump @babel/cli from 7.22.15 to 7.23.0 [[7888cd2](https://github.com/Tomas2D/knex-firebird-dialect/commit/7888cd202c23f2d159c5b0874cc73900632549f8)]
-  Merge pull request [#229](https://github.com/Tomas2D/knex-firebird-dialect/issues/229) from Tomas2D/dependabot/npm_and_yarn/eslint-8.50.0 [[78ba0e5](https://github.com/Tomas2D/knex-firebird-dialect/commit/78ba0e559f42592eca82cbb691b00380bac61666)]
-  Bump eslint from 8.49.0 to 8.50.0 [[6d2de54](https://github.com/Tomas2D/knex-firebird-dialect/commit/6d2de54405bb3b58a7e114cccfd5035fb05321a2)]
- 📝 Create FUNDING.yml [[f02c404](https://github.com/Tomas2D/knex-firebird-dialect/commit/f02c404117fae8dc76a8a2e0c1a4448443e4fe7d)]
-  Merge pull request [#227](https://github.com/Tomas2D/knex-firebird-dialect/issues/227) from Tomas2D/revert-226-dependabot/npm_and_yarn/get-stream-8.0.0 [[1ecaf8e](https://github.com/Tomas2D/knex-firebird-dialect/commit/1ecaf8e54dc39fbe1262ca468937dd98a14b7155)]
-  Revert &quot;Bump get-stream from 6.0.1 to 8.0.0&quot; [[182a762](https://github.com/Tomas2D/knex-firebird-dialect/commit/182a7621ee74efaca7c11236e7ee2785f928c831)]
-  Merge pull request [#226](https://github.com/Tomas2D/knex-firebird-dialect/issues/226) from Tomas2D/dependabot/npm_and_yarn/get-stream-8.0.0 [[f273f8a](https://github.com/Tomas2D/knex-firebird-dialect/commit/f273f8ad83daff2865f88ed788c864411c224931)]
-  Bump get-stream from 6.0.1 to 8.0.0 [[333bc56](https://github.com/Tomas2D/knex-firebird-dialect/commit/333bc56e1f48f94369ebb40a1b88014b012db8b6)]
-  Merge pull request [#225](https://github.com/Tomas2D/knex-firebird-dialect/issues/225) from Tomas2D/revert-222-dependabot/npm_and_yarn/get-stream-8.0.0 [[ae52190](https://github.com/Tomas2D/knex-firebird-dialect/commit/ae521909deb935da17988c21d5975ba4ba9a7559)]
-  Revert &quot;Bump get-stream from 6.0.1 to 8.0.0&quot; [[ea3c952](https://github.com/Tomas2D/knex-firebird-dialect/commit/ea3c95228ff0618871fa8a470b18a2e59113b8c0)]
-  Merge pull request [#222](https://github.com/Tomas2D/knex-firebird-dialect/issues/222) from Tomas2D/dependabot/npm_and_yarn/get-stream-8.0.0 [[03bab85](https://github.com/Tomas2D/knex-firebird-dialect/commit/03bab856c72be41f8013b58009a73ccb70788555)]
-  Merge pull request [#223](https://github.com/Tomas2D/knex-firebird-dialect/issues/223) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.20 [[3bfd2b6](https://github.com/Tomas2D/knex-firebird-dialect/commit/3bfd2b68c380b54d63bbbace3f3abbe95fdd34c3)]
-  Merge pull request [#221](https://github.com/Tomas2D/knex-firebird-dialect/issues/221) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.4.0 [[afd6fff](https://github.com/Tomas2D/knex-firebird-dialect/commit/afd6fffb1058de827e576686ed80a4597dbbfdd8)]
-  Merge pull request [#224](https://github.com/Tomas2D/knex-firebird-dialect/issues/224) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.20 [[ea02585](https://github.com/Tomas2D/knex-firebird-dialect/commit/ea0258566a9eec15f2d0ad611b82d333d8714544)]
-  Bump @babel/core from 7.22.19 to 7.22.20 [[b96a51e](https://github.com/Tomas2D/knex-firebird-dialect/commit/b96a51e38935b61097d386761f49b1054ac4870d)]
-  Bump @babel/preset-env from 7.22.15 to 7.22.20 [[8776f6b](https://github.com/Tomas2D/knex-firebird-dialect/commit/8776f6bcf35e1dcfac3bdc84ff38623fb7977f36)]
-  Bump get-stream from 6.0.1 to 8.0.0 [[acd7ee5](https://github.com/Tomas2D/knex-firebird-dialect/commit/acd7ee5e8a6eafcbfe96ab3393c50c1d3699176e)]
-  Bump eslint-plugin-jest from 27.2.3 to 27.4.0 [[f34e387](https://github.com/Tomas2D/knex-firebird-dialect/commit/f34e387e2892b9a2fb400c8d134afb6004a1de11)]
-  Merge pull request [#220](https://github.com/Tomas2D/knex-firebird-dialect/issues/220) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.19 [[cb1271f](https://github.com/Tomas2D/knex-firebird-dialect/commit/cb1271f79d64fcef24a726592800e6288b44b4fb)]
-  Bump @babel/core from 7.22.17 to 7.22.19 [[20be975](https://github.com/Tomas2D/knex-firebird-dialect/commit/20be9755afec692ca66279c8dbb1edbf87ccf863)]
-  Merge pull request [#219](https://github.com/Tomas2D/knex-firebird-dialect/issues/219) from Tomas2D/dependabot/npm_and_yarn/jest-29.7.0 [[dd5ed56](https://github.com/Tomas2D/knex-firebird-dialect/commit/dd5ed56c29144cabda8d8e2b965eed624a1cd2a0)]
-  Bump jest from 29.6.4 to 29.7.0 [[ccbdbfb](https://github.com/Tomas2D/knex-firebird-dialect/commit/ccbdbfbcef6d35bf3c6b7e6b9f7ab850392bf1ee)]
-  Merge pull request [#217](https://github.com/Tomas2D/knex-firebird-dialect/issues/217) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.17 [[8eeffd3](https://github.com/Tomas2D/knex-firebird-dialect/commit/8eeffd3b7b8ea4f224792023dff6863f9fab4da7)]
-  Merge pull request [#218](https://github.com/Tomas2D/knex-firebird-dialect/issues/218) from Tomas2D/dependabot/npm_and_yarn/eslint-8.49.0 [[d680796](https://github.com/Tomas2D/knex-firebird-dialect/commit/d680796943d1b3b39837232ce9f71dc232565d5d)]
-  Bump eslint from 8.48.0 to 8.49.0 [[5408639](https://github.com/Tomas2D/knex-firebird-dialect/commit/5408639efa844549948287bd9355fce03bdf8f53)]
-  Bump @babel/core from 7.22.15 to 7.22.17 [[ff84e7e](https://github.com/Tomas2D/knex-firebird-dialect/commit/ff84e7ec8fad3bd7ef57bc381ed9eae51e68ad61)]
-  Merge pull request [#210](https://github.com/Tomas2D/knex-firebird-dialect/issues/210) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.15 [[d70f8df](https://github.com/Tomas2D/knex-firebird-dialect/commit/d70f8df7ea020f8393aa33515c280fb1ceba8c7f)]
-  Merge pull request [#213](https://github.com/Tomas2D/knex-firebird-dialect/issues/213) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.15 [[fe86fdc](https://github.com/Tomas2D/knex-firebird-dialect/commit/fe86fdc9a4b0fbd42a4c06fc549e34b8163e9088)]
-  Merge pull request [#215](https://github.com/Tomas2D/knex-firebird-dialect/issues/215) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.22.15 [[a888ccf](https://github.com/Tomas2D/knex-firebird-dialect/commit/a888ccf3462e015f8253485bf9d46867bc20db55)]
-  Bump @babel/preset-env from 7.22.14 to 7.22.15 [[ada3742](https://github.com/Tomas2D/knex-firebird-dialect/commit/ada37428233c925186a5bc4b625a2693627aa869)]
-  Merge pull request [#212](https://github.com/Tomas2D/knex-firebird-dialect/issues/212) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.22.15 [[0e8b290](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e8b290fd76c39b0c7b818996af1f5f544a024d7)]
-  Merge pull request [#216](https://github.com/Tomas2D/knex-firebird-dialect/issues/216) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.15 [[58b6562](https://github.com/Tomas2D/knex-firebird-dialect/commit/58b6562c0aa39f8bd728cbe80d9cf66a9a4566d9)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.22.11 to 7.22.15 [[f479e36](https://github.com/Tomas2D/knex-firebird-dialect/commit/f479e368cf0eab5745e2780797096cdbb4dca3cb)]
-  Bump @babel/core from 7.22.11 to 7.22.15 [[116d342](https://github.com/Tomas2D/knex-firebird-dialect/commit/116d342bd9fad828237731c1eb875a0292a39025)]
-  Bump @babel/eslint-parser from 7.22.11 to 7.22.15 [[a84c367](https://github.com/Tomas2D/knex-firebird-dialect/commit/a84c3677e6ff71762f4bea18f2517c7389f0c074)]
-  Merge pull request [#211](https://github.com/Tomas2D/knex-firebird-dialect/issues/211) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.22.15 [[7215191](https://github.com/Tomas2D/knex-firebird-dialect/commit/7215191f2816620a8cf46c5a2f7b5d6f071d6f5e)]
-  Merge pull request [#214](https://github.com/Tomas2D/knex-firebird-dialect/issues/214) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.22.15 [[a7e5639](https://github.com/Tomas2D/knex-firebird-dialect/commit/a7e5639efeb20525d01b0bd1ed3d138463a5201c)]
-  Bump @babel/cli from 7.22.10 to 7.22.15 [[2c6802c](https://github.com/Tomas2D/knex-firebird-dialect/commit/2c6802c23837faed4efbae4094ecc3a2466ecf4e)]
-  Bump @babel/plugin-transform-runtime from 7.22.10 to 7.22.15 [[f61259b](https://github.com/Tomas2D/knex-firebird-dialect/commit/f61259b4fd02a2e7ceb36137d909173ac29f03f5)]
-  Bump @babel/runtime from 7.22.11 to 7.22.15 [[9013708](https://github.com/Tomas2D/knex-firebird-dialect/commit/9013708cd4fee1d3c0277f910389051dbd71e462)]
-  Merge pull request [#209](https://github.com/Tomas2D/knex-firebird-dialect/issues/209) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.14 [[5d9af04](https://github.com/Tomas2D/knex-firebird-dialect/commit/5d9af042458f039c177d7bcf30f6cd77c3478a95)]
-  Bump @babel/preset-env from 7.22.10 to 7.22.14 [[03d8493](https://github.com/Tomas2D/knex-firebird-dialect/commit/03d8493ae5fd2f459787adf21eae8db28cc4cc66)]
-  Merge pull request [#208](https://github.com/Tomas2D/knex-firebird-dialect/issues/208) from Tomas2D/dependabot/npm_and_yarn/prettier-3.0.3 [[f57e32a](https://github.com/Tomas2D/knex-firebird-dialect/commit/f57e32addbde882d0d1894d960be64ea4a44e615)]
-  Bump prettier from 3.0.2 to 3.0.3 [[13a6f2a](https://github.com/Tomas2D/knex-firebird-dialect/commit/13a6f2ad77cc4c60feaca56c6195effa4134678a)]
-  Merge pull request [#207](https://github.com/Tomas2D/knex-firebird-dialect/issues/207) from Tomas2D/dependabot/npm_and_yarn/eslint-8.48.0 [[b6030f7](https://github.com/Tomas2D/knex-firebird-dialect/commit/b6030f779533e070b2009bb6d3db3b1135c32699)]
-  Merge pull request [#202](https://github.com/Tomas2D/knex-firebird-dialect/issues/202) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.11 [[710f47b](https://github.com/Tomas2D/knex-firebird-dialect/commit/710f47b4fa66bda8bbc52160bf522b6653410aff)]
-  Bump eslint from 8.47.0 to 8.48.0 [[3c8f0c0](https://github.com/Tomas2D/knex-firebird-dialect/commit/3c8f0c07ba9ca278e4c34119e2ed735fc3fe6fda)]
-  Merge pull request [#204](https://github.com/Tomas2D/knex-firebird-dialect/issues/204) from Tomas2D/dependabot/npm_and_yarn/jest-29.6.4 [[503713d](https://github.com/Tomas2D/knex-firebird-dialect/commit/503713d0103ef9e66e314f2a950303304842385e)]
-  Merge pull request [#205](https://github.com/Tomas2D/knex-firebird-dialect/issues/205) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.11 [[e1e5f22](https://github.com/Tomas2D/knex-firebird-dialect/commit/e1e5f22d8b23c5d848d0ce036c958d44c9360e29)]
-  Bump @babel/eslint-parser from 7.22.10 to 7.22.11 [[6dd912d](https://github.com/Tomas2D/knex-firebird-dialect/commit/6dd912d38b6d87061a44c509ce8f4f59c2c91fc7)]
-  Merge pull request [#203](https://github.com/Tomas2D/knex-firebird-dialect/issues/203) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.22.11 [[3d8363c](https://github.com/Tomas2D/knex-firebird-dialect/commit/3d8363c790eeea3cdcc8921b9652cdfd042f1f30)]
-  Merge pull request [#206](https://github.com/Tomas2D/knex-firebird-dialect/issues/206) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.22.11 [[61bf9f3](https://github.com/Tomas2D/knex-firebird-dialect/commit/61bf9f3a2f556d8cdf7f006192c2cbdc708736fc)]
-  Bump @babel/runtime from 7.22.10 to 7.22.11 [[d5f915e](https://github.com/Tomas2D/knex-firebird-dialect/commit/d5f915e198dfd8cb6f8dec1b04b7838923c151a2)]
-  Bump @babel/core from 7.22.10 to 7.22.11 [[b3d6a12](https://github.com/Tomas2D/knex-firebird-dialect/commit/b3d6a12545edcd92453186cb0dfd637de8657689)]
-  Bump jest from 29.6.3 to 29.6.4 [[2646fcd](https://github.com/Tomas2D/knex-firebird-dialect/commit/2646fcd9ffc94ec8e3afe4282dbeaa77dbad4dab)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.22.5 to 7.22.11 [[a319bc4](https://github.com/Tomas2D/knex-firebird-dialect/commit/a319bc4e1cba982659f02d4614e492986bcbc55a)]
-  Merge pull request [#201](https://github.com/Tomas2D/knex-firebird-dialect/issues/201) from Tomas2D/dependabot/npm_and_yarn/jest-29.6.3 [[999d1d5](https://github.com/Tomas2D/knex-firebird-dialect/commit/999d1d5180697f0df0ccfab6450ec604768dfcbb)]
-  Bump jest from 29.6.2 to 29.6.3 [[901cef4](https://github.com/Tomas2D/knex-firebird-dialect/commit/901cef402c91e8650aefe0a528c80f8852b03169)]
-  Merge pull request [#200](https://github.com/Tomas2D/knex-firebird-dialect/issues/200) from Tomas2D/revert-199-dependabot/npm_and_yarn/get-stream-8.0.0 [[eceed88](https://github.com/Tomas2D/knex-firebird-dialect/commit/eceed88a21e02ea5006240371e1c446c4e76e34b)]
-  Revert &quot;Bump get-stream from 6.0.1 to 8.0.0&quot; [[1e5d38e](https://github.com/Tomas2D/knex-firebird-dialect/commit/1e5d38e9c158c1b2e958a15651d0e27b450aaafd)]
-  Merge pull request [#198](https://github.com/Tomas2D/knex-firebird-dialect/issues/198) from Tomas2D/dependabot/npm_and_yarn/prettier-3.0.2 [[dfe10ed](https://github.com/Tomas2D/knex-firebird-dialect/commit/dfe10edaf784047965ccef209ea3c38b7fa1e868)]
-  Merge pull request [#199](https://github.com/Tomas2D/knex-firebird-dialect/issues/199) from Tomas2D/dependabot/npm_and_yarn/get-stream-8.0.0 [[8038271](https://github.com/Tomas2D/knex-firebird-dialect/commit/80382717707708355804c43b3220f37478b62fc0)]
-  Bump get-stream from 6.0.1 to 8.0.0 [[b646a8e](https://github.com/Tomas2D/knex-firebird-dialect/commit/b646a8e2521123daa94b21bd80c375451f0bd11c)]
-  Bump prettier from 3.0.1 to 3.0.2 [[4ceed10](https://github.com/Tomas2D/knex-firebird-dialect/commit/4ceed1034adcaad103f228911ae639e120084269)]
-  Merge pull request [#197](https://github.com/Tomas2D/knex-firebird-dialect/issues/197) from Tomas2D/dependabot/npm_and_yarn/eslint-8.47.0 [[be38864](https://github.com/Tomas2D/knex-firebird-dialect/commit/be388642f6ee64dde9fa31fdd7649d7c34cf1cff)]
-  Bump eslint from 8.46.0 to 8.47.0 [[2dc6a36](https://github.com/Tomas2D/knex-firebird-dialect/commit/2dc6a3661f900fbd972d83dcc82a304d824d990d)]
-  Merge pull request [#192](https://github.com/Tomas2D/knex-firebird-dialect/issues/192) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.10 [[6b2c872](https://github.com/Tomas2D/knex-firebird-dialect/commit/6b2c8723b9913df00e94afb072955a4b1f6a731a)]
-  Merge pull request [#193](https://github.com/Tomas2D/knex-firebird-dialect/issues/193) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.10 [[70e7829](https://github.com/Tomas2D/knex-firebird-dialect/commit/70e78292f7970ad8669e5eb9d6e57021c2b6eb16)]
-  Merge pull request [#194](https://github.com/Tomas2D/knex-firebird-dialect/issues/194) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.22.10 [[afcd1a7](https://github.com/Tomas2D/knex-firebird-dialect/commit/afcd1a75f2060396cc30ffd9664bda9f499ecfb1)]
-  Merge pull request [#196](https://github.com/Tomas2D/knex-firebird-dialect/issues/196) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.10 [[4c6aefa](https://github.com/Tomas2D/knex-firebird-dialect/commit/4c6aefa4cde3e68d8b0afba0195f644d0bc53d97)]
-  Bump @babel/preset-env from 7.22.9 to 7.22.10 [[be79c3a](https://github.com/Tomas2D/knex-firebird-dialect/commit/be79c3a5dbee62e0114caabc786874cf38d1f274)]
-  Bump @babel/core from 7.22.9 to 7.22.10 [[76b99bc](https://github.com/Tomas2D/knex-firebird-dialect/commit/76b99bc038e2b7173365e08a75af77ab2f96a8a1)]
-  Merge pull request [#191](https://github.com/Tomas2D/knex-firebird-dialect/issues/191) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.22.10 [[fd7dc1c](https://github.com/Tomas2D/knex-firebird-dialect/commit/fd7dc1c7f73e4575c31f9ccbb558c370bed7211a)]
-  Merge pull request [#195](https://github.com/Tomas2D/knex-firebird-dialect/issues/195) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.22.10 [[71c8fcc](https://github.com/Tomas2D/knex-firebird-dialect/commit/71c8fcc8f2ba14095abe89edeffbc74c820cfa37)]
-  Bump @babel/runtime from 7.22.6 to 7.22.10 [[12b7eb9](https://github.com/Tomas2D/knex-firebird-dialect/commit/12b7eb99bf10406084a8313c51ec709fe0601956)]
-  Bump @babel/plugin-transform-runtime from 7.22.9 to 7.22.10 [[4c75233](https://github.com/Tomas2D/knex-firebird-dialect/commit/4c7523330fdcff2a4d9f0821bb0c048b79db00e7)]
-  Bump @babel/eslint-parser from 7.22.9 to 7.22.10 [[2b823fa](https://github.com/Tomas2D/knex-firebird-dialect/commit/2b823fa5d6ddebdd910426df44ec0d11cfaf8737)]
-  Bump @babel/cli from 7.22.9 to 7.22.10 [[7b3b185](https://github.com/Tomas2D/knex-firebird-dialect/commit/7b3b185475c87578ba508a8698f2a9ec9c953168)]
-  Merge pull request [#189](https://github.com/Tomas2D/knex-firebird-dialect/issues/189) from Tomas2D/dependabot/npm_and_yarn/prettier-3.0.1 [[2d84da2](https://github.com/Tomas2D/knex-firebird-dialect/commit/2d84da2c1caf2bba996f5cef88f80072e85221b1)]
-  Merge pull request [#190](https://github.com/Tomas2D/knex-firebird-dialect/issues/190) from Tomas2D/dependabot/npm_and_yarn/eslint-config-prettier-9.0.0 [[98df996](https://github.com/Tomas2D/knex-firebird-dialect/commit/98df9968d90e1887c7bd4e42d92f9227eecc9045)]
-  Bump prettier from 2.8.8 to 3.0.1 [[65786dd](https://github.com/Tomas2D/knex-firebird-dialect/commit/65786dd7bb3afbda6493f45f352d1418a6ea7073)]
-  Bump eslint-config-prettier from 8.9.0 to 9.0.0 [[9131eb9](https://github.com/Tomas2D/knex-firebird-dialect/commit/9131eb91e2b6ca29d0fdba0d6eb955f492da756a)]
-  Merge pull request [#187](https://github.com/Tomas2D/knex-firebird-dialect/issues/187) from Tomas2D/dependabot/npm_and_yarn/eslint-8.46.0 [[b80adeb](https://github.com/Tomas2D/knex-firebird-dialect/commit/b80adeb068efd6b38b2bbd5608f76fbcf1d6db4b)]
-  Bump eslint from 8.45.0 to 8.46.0 [[5c964d6](https://github.com/Tomas2D/knex-firebird-dialect/commit/5c964d6b7f63f09db75d41df43c1d7cdebe17fdd)]
-  Merge pull request [#185](https://github.com/Tomas2D/knex-firebird-dialect/issues/185) from Tomas2D/dependabot/npm_and_yarn/jest-29.6.2 [[62d6929](https://github.com/Tomas2D/knex-firebird-dialect/commit/62d69291813f662158cdf10b1d8233d518059174)]
-  Merge pull request [#186](https://github.com/Tomas2D/knex-firebird-dialect/issues/186) from Tomas2D/dependabot/npm_and_yarn/eslint-config-prettier-8.9.0 [[2bf858d](https://github.com/Tomas2D/knex-firebird-dialect/commit/2bf858d03e0e4594400eeecd51076a96cac9587d)]
-  Bump jest from 29.6.1 to 29.6.2 [[a29c47e](https://github.com/Tomas2D/knex-firebird-dialect/commit/a29c47ea63114d015ab8dc3767e0ccf265cfb923)]
-  Bump eslint-config-prettier from 8.8.0 to 8.9.0 [[d426d5a](https://github.com/Tomas2D/knex-firebird-dialect/commit/d426d5aa62714a00895ed8b5b48d194c7732f448)]
-  Merge pull request [#184](https://github.com/Tomas2D/knex-firebird-dialect/issues/184) from Tomas2D/dependabot/npm_and_yarn/eslint-8.45.0 [[55ec630](https://github.com/Tomas2D/knex-firebird-dialect/commit/55ec630c6d466751730b36ed539fc2d797ddc954)]
-  Bump eslint from 8.44.0 to 8.45.0 [[f49a400](https://github.com/Tomas2D/knex-firebird-dialect/commit/f49a400ee50fb973aa00df9132e2979ae67f297f)]
-  Merge pull request [#182](https://github.com/Tomas2D/knex-firebird-dialect/issues/182) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.22.9 [[10bec22](https://github.com/Tomas2D/knex-firebird-dialect/commit/10bec228e7c665907f263a0f87503a823be8a7ef)]
-  Merge pull request [#183](https://github.com/Tomas2D/knex-firebird-dialect/issues/183) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.2.3 [[101848f](https://github.com/Tomas2D/knex-firebird-dialect/commit/101848f0b1f397cc213292db0b9ea88578961aa4)]
-  Bump eslint-plugin-jest from 27.2.2 to 27.2.3 [[d7c9e2f](https://github.com/Tomas2D/knex-firebird-dialect/commit/d7c9e2f29d85ef1869138910446d483b63ed37b2)]
-  Bump @babel/plugin-transform-runtime from 7.22.7 to 7.22.9 [[e3c2e0f](https://github.com/Tomas2D/knex-firebird-dialect/commit/e3c2e0f3a86a2c9d3f6834ca008652ba240ff409)]
-  Merge pull request [#177](https://github.com/Tomas2D/knex-firebird-dialect/issues/177) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.9 [[1dabe0a](https://github.com/Tomas2D/knex-firebird-dialect/commit/1dabe0aee77ffae1df111807c533bc3ab86d1d68)]
-  Merge pull request [#179](https://github.com/Tomas2D/knex-firebird-dialect/issues/179) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.22.9 [[b76451d](https://github.com/Tomas2D/knex-firebird-dialect/commit/b76451d174c57c92b2ecfef0a927ae055f41647d)]
-  Merge pull request [#180](https://github.com/Tomas2D/knex-firebird-dialect/issues/180) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.9 [[529c570](https://github.com/Tomas2D/knex-firebird-dialect/commit/529c57098d80b5a05281d8a3490472765ff4c731)]
-  Merge pull request [#178](https://github.com/Tomas2D/knex-firebird-dialect/issues/178) from Tomas2D/dependabot/npm_and_yarn/knex-2.5.1 [[f5fd625](https://github.com/Tomas2D/knex-firebird-dialect/commit/f5fd625c4191280b4214a893051d44a8d06574c3)]
-  Merge pull request [#181](https://github.com/Tomas2D/knex-firebird-dialect/issues/181) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.9 [[9f1e51f](https://github.com/Tomas2D/knex-firebird-dialect/commit/9f1e51f8ba4ad54016b0e33530648b7b34d73658)]
-  Bump @babel/eslint-parser from 7.22.7 to 7.22.9 [[7c9405b](https://github.com/Tomas2D/knex-firebird-dialect/commit/7c9405bde8896251d6a317dc51a588d707267cc1)]
-  Bump @babel/core from 7.22.8 to 7.22.9 [[ba02181](https://github.com/Tomas2D/knex-firebird-dialect/commit/ba0218191a5a20c2c61ea22bc7b2369318bb46fb)]
-  Bump @babel/cli from 7.22.6 to 7.22.9 [[3b16142](https://github.com/Tomas2D/knex-firebird-dialect/commit/3b1614215c6b25872959856d3f56c172d652fa05)]
-  Bump knex from 2.5.0 to 2.5.1 [[7714610](https://github.com/Tomas2D/knex-firebird-dialect/commit/7714610923da8d82cf82acd24212d7872c7a5030)]
-  Bump @babel/preset-env from 7.22.7 to 7.22.9 [[842d838](https://github.com/Tomas2D/knex-firebird-dialect/commit/842d838baffa6ba42deba09a2ba4edc38d8fb8ce)]
-  Merge pull request [#173](https://github.com/Tomas2D/knex-firebird-dialect/issues/173) from Tomas2D/dependabot/npm_and_yarn/jest-29.6.1 [[6c18687](https://github.com/Tomas2D/knex-firebird-dialect/commit/6c18687a3846cedf020e9febee6fc86085054020)]
-  Merge pull request [#176](https://github.com/Tomas2D/knex-firebird-dialect/issues/176) from Tomas2D/dependabot/npm_and_yarn/semver-5.7.2 [[80d1417](https://github.com/Tomas2D/knex-firebird-dialect/commit/80d1417c1bc09fa49768cf892addfc17681989cc)]
-  Merge pull request [#174](https://github.com/Tomas2D/knex-firebird-dialect/issues/174) from Tomas2D/dependabot/npm_and_yarn/knex-2.5.0 [[c7f7f84](https://github.com/Tomas2D/knex-firebird-dialect/commit/c7f7f84bf2fff309c5d99d21dbf45a58010f04bf)]
-  Bump semver from 5.7.1 to 5.7.2 [[0e64e17](https://github.com/Tomas2D/knex-firebird-dialect/commit/0e64e17900f65571d05365c45ce088d7965f46a6)]
-  Merge pull request [#172](https://github.com/Tomas2D/knex-firebird-dialect/issues/172) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.22.6 [[d51d323](https://github.com/Tomas2D/knex-firebird-dialect/commit/d51d3239f690021bd7aab32cb39c1f9cad4a6ec0)]
-  Merge pull request [#175](https://github.com/Tomas2D/knex-firebird-dialect/issues/175) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.7 [[62bfaf4](https://github.com/Tomas2D/knex-firebird-dialect/commit/62bfaf4fad3016be53f2d74eb391790701c18723)]
-  Bump @babel/eslint-parser from 7.22.6 to 7.22.7 [[7587c08](https://github.com/Tomas2D/knex-firebird-dialect/commit/7587c08c9f9c0bad04a14933f11b28e429ba609c)]
-  Bump knex from 2.4.2 to 2.5.0 [[c1c848b](https://github.com/Tomas2D/knex-firebird-dialect/commit/c1c848bd7af5ac828a25cc0f9e25ad2cec2a8b8c)]
-  Bump jest from 29.6.0 to 29.6.1 [[64a1f6a](https://github.com/Tomas2D/knex-firebird-dialect/commit/64a1f6a69718c4dfb37b54f215ba697202e39a72)]
-  Bump @babel/runtime from 7.22.5 to 7.22.6 [[ad32f3e](https://github.com/Tomas2D/knex-firebird-dialect/commit/ad32f3efb7635766733b3e56dcd9687a1576f268)]
-  Merge pull request [#169](https://github.com/Tomas2D/knex-firebird-dialect/issues/169) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.22.7 [[1b08934](https://github.com/Tomas2D/knex-firebird-dialect/commit/1b089342a7699842e4c63db2e5ab4e3834822f41)]
-  Merge pull request [#170](https://github.com/Tomas2D/knex-firebird-dialect/issues/170) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.8 [[375c1d3](https://github.com/Tomas2D/knex-firebird-dialect/commit/375c1d3bbdf85f50a8d7baf3e20ef5ecc2866ce0)]
-  Merge pull request [#163](https://github.com/Tomas2D/knex-firebird-dialect/issues/163) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.22.6 [[a07ce72](https://github.com/Tomas2D/knex-firebird-dialect/commit/a07ce72c9e38cc8650630eb54ffb84e3103b9501)]
-  Merge pull request [#171](https://github.com/Tomas2D/knex-firebird-dialect/issues/171) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.7 [[14f697a](https://github.com/Tomas2D/knex-firebird-dialect/commit/14f697a12c80b028c015d77e08f7b545f4f23bd5)]
-  Bump @babel/core from 7.22.5 to 7.22.8 [[c9c2da4](https://github.com/Tomas2D/knex-firebird-dialect/commit/c9c2da41a99925e3fc0f56cd33a7cbcb5bb2a476)]
-  Bump @babel/plugin-transform-runtime from 7.22.5 to 7.22.7 [[b7d2bc3](https://github.com/Tomas2D/knex-firebird-dialect/commit/b7d2bc3cdeb10700dbd772e2cee8b0bf1e37ac83)]
-  Bump @babel/preset-env from 7.22.5 to 7.22.7 [[50dc8a3](https://github.com/Tomas2D/knex-firebird-dialect/commit/50dc8a3087a8ec343de8461ff8928ff7204d6412)]
-  Merge pull request [#162](https://github.com/Tomas2D/knex-firebird-dialect/issues/162) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.6 [[4ba363f](https://github.com/Tomas2D/knex-firebird-dialect/commit/4ba363ff48dbf374354af9211808f1d2c6ff4389)]
-  Merge pull request [#166](https://github.com/Tomas2D/knex-firebird-dialect/issues/166) from Tomas2D/dependabot/npm_and_yarn/jest-29.6.0 [[1aeeed1](https://github.com/Tomas2D/knex-firebird-dialect/commit/1aeeed184c7ce96a031bfa5d4bf9376fdb5fc931)]
-  Bump jest from 29.5.0 to 29.6.0 [[461025f](https://github.com/Tomas2D/knex-firebird-dialect/commit/461025f2690b0506bba2b2e18be087e887287793)]
-  Bump @babel/cli from 7.22.5 to 7.22.6 [[39db546](https://github.com/Tomas2D/knex-firebird-dialect/commit/39db546b6c85a9a810c1929b1d717b0a98ba3b34)]
-  Bump @babel/eslint-parser from 7.22.5 to 7.22.6 [[ed09d6b](https://github.com/Tomas2D/knex-firebird-dialect/commit/ed09d6b116e4533c5e09afe8bb1ebe7f9110e74f)]
-  Merge pull request [#160](https://github.com/Tomas2D/knex-firebird-dialect/issues/160) from Tomas2D/dependabot/npm_and_yarn/eslint-8.44.0 [[d57c0e2](https://github.com/Tomas2D/knex-firebird-dialect/commit/d57c0e27d02bdf0804cdfcfcced0e4bc2db7827e)]
-  Merge pull request [#161](https://github.com/Tomas2D/knex-firebird-dialect/issues/161) from Tomas2D/dependabot/npm_and_yarn/get-stream-7.0.1 [[a4ba2a4](https://github.com/Tomas2D/knex-firebird-dialect/commit/a4ba2a49abe7a4cde7d55fbda30a18e6e6264a0c)]
-  Bump get-stream from 7.0.0 to 7.0.1 [[cd67196](https://github.com/Tomas2D/knex-firebird-dialect/commit/cd67196000efeeb0e2738e0834806f0ffed84acb)]
-  Bump eslint from 8.43.0 to 8.44.0 [[69664fb](https://github.com/Tomas2D/knex-firebird-dialect/commit/69664fb8a70a7cb43ff6ee7dc5154dfaf21bf861)]
-  Merge pull request [#157](https://github.com/Tomas2D/knex-firebird-dialect/issues/157) from Tomas2D/dependabot/npm_and_yarn/get-stream-7.0.0 [[862069e](https://github.com/Tomas2D/knex-firebird-dialect/commit/862069ef5e9afb07f71c5f656243f9b624ce7a16)]
-  Merge pull request [#158](https://github.com/Tomas2D/knex-firebird-dialect/issues/158) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.2.2 [[4b4022a](https://github.com/Tomas2D/knex-firebird-dialect/commit/4b4022a202c6a67ad464b3a6b3731b347c9ee9e8)]
-  Merge pull request [#159](https://github.com/Tomas2D/knex-firebird-dialect/issues/159) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.22.5 [[d021e9a](https://github.com/Tomas2D/knex-firebird-dialect/commit/d021e9aa2cbf6f3f8d01710a7d9beea9348af1ec)]
-  Bump @babel/eslint-parser from 7.21.8 to 7.22.5 [[e6b0cbc](https://github.com/Tomas2D/knex-firebird-dialect/commit/e6b0cbc64c0812c893c0aa8eaed32772cbb7b121)]
-  Bump eslint-plugin-jest from 27.2.1 to 27.2.2 [[ff95673](https://github.com/Tomas2D/knex-firebird-dialect/commit/ff95673c08893e70ec78e4d56d747a5bd72b7272)]
-  Bump get-stream from 6.0.1 to 7.0.0 [[58d94bb](https://github.com/Tomas2D/knex-firebird-dialect/commit/58d94bb2c9968ac3b43c70c5989680e7846decaf)]
-  Merge pull request [#154](https://github.com/Tomas2D/knex-firebird-dialect/issues/154) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.22.5 [[c8440d5](https://github.com/Tomas2D/knex-firebird-dialect/commit/c8440d52f12b8704046eb306b7ff2859a221d81c)]
-  Merge pull request [#155](https://github.com/Tomas2D/knex-firebird-dialect/issues/155) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.22.5 [[7919637](https://github.com/Tomas2D/knex-firebird-dialect/commit/791963745002ba7254fb9352dfcc2e5faf8f1ad6)]
-  Merge pull request [#156](https://github.com/Tomas2D/knex-firebird-dialect/issues/156) from Tomas2D/dependabot/npm_and_yarn/eslint-8.43.0 [[f3d9901](https://github.com/Tomas2D/knex-firebird-dialect/commit/f3d990156ba595801b5692be9c8483a3c906c5c2)]
-  Bump eslint from 8.42.0 to 8.43.0 [[0029737](https://github.com/Tomas2D/knex-firebird-dialect/commit/0029737065831ef272cb0e66c55d033143aff43d)]
-  Bump @babel/plugin-transform-runtime from 7.22.4 to 7.22.5 [[c1f2e5b](https://github.com/Tomas2D/knex-firebird-dialect/commit/c1f2e5b56f594dab1189c73c7ef91ab5d913b17e)]
-  Bump @babel/cli from 7.21.5 to 7.22.5 [[8abb053](https://github.com/Tomas2D/knex-firebird-dialect/commit/8abb05366bca4819ca3498d9486078cfc8c3b70d)]
-  Merge pull request [#151](https://github.com/Tomas2D/knex-firebird-dialect/issues/151) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.22.5 [[9e5ad7c](https://github.com/Tomas2D/knex-firebird-dialect/commit/9e5ad7ceabb72271653d9f0206ce955cc0ef04d7)]
-  Merge pull request [#150](https://github.com/Tomas2D/knex-firebird-dialect/issues/150) from Tomas2D/dependabot/npm_and_yarn/get-stream-7.0.0 [[bfdf28c](https://github.com/Tomas2D/knex-firebird-dialect/commit/bfdf28c3c7e8bd0f8752cccc1018e1046409a212)]
-  Merge pull request [#153](https://github.com/Tomas2D/knex-firebird-dialect/issues/153) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.22.5 [[9a41a0b](https://github.com/Tomas2D/knex-firebird-dialect/commit/9a41a0bd581883f162c4f0896ecb6357b3b997b6)]
-  Bump @babel/runtime from 7.22.3 to 7.22.5 [[435e9bf](https://github.com/Tomas2D/knex-firebird-dialect/commit/435e9bffbbc9dace100b604d360d62eebc237d83)]
-  Merge pull request [#152](https://github.com/Tomas2D/knex-firebird-dialect/issues/152) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.22.5 [[8a77278](https://github.com/Tomas2D/knex-firebird-dialect/commit/8a772786966b835ef2469ee6b95723971f82d6fe)]
-  Bump @babel/core from 7.22.1 to 7.22.5 [[2295b71](https://github.com/Tomas2D/knex-firebird-dialect/commit/2295b7191e479759f7f171b332c00c274b403a77)]
-  Bump @babel/preset-env from 7.22.4 to 7.22.5 [[360aabd](https://github.com/Tomas2D/knex-firebird-dialect/commit/360aabd24689bbb6611db19b39e32543a1855ceb)]
-  Bump get-stream from 6.0.1 to 7.0.0 [[62be683](https://github.com/Tomas2D/knex-firebird-dialect/commit/62be6831d867aff2518c43485c3bf260e2dcaefa)]


<a name="1.4.6"></a>
## 1.4.6 (2023-06-03)

### Changed

- ⬆️ Upgrade dependencies [[291de0b](https://github.com/Tomas2D/knex-firebird-dialect/commit/291de0b6eedb496ebe7dda0dab3baf88f15a564b)]


<a name="1.4.5"></a>
## 1.4.5 (2023-05-01)

### Added

- ✅ Fix tests [[f6856ca](https://github.com/Tomas2D/knex-firebird-dialect/commit/f6856ca76b872c7b70837e00d4416f6b417f4aee)]

### Fixed

- 💚 Add missing binaries to the Ubuntu image [[08d4172](https://github.com/Tomas2D/knex-firebird-dialect/commit/08d41723806bd61ca01175a92a0e7b6a96e804bf)]
- 💚 Add missing binaries to the Ubuntu image [[888e0e0](https://github.com/Tomas2D/knex-firebird-dialect/commit/888e0e0de757c28a187abfd1ab61cce92ca49e02)]

### Miscellaneous

-  Merge pull request [#136](https://github.com/Tomas2D/knex-firebird-dialect/issues/136) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.21.5 [[6e89b09](https://github.com/Tomas2D/knex-firebird-dialect/commit/6e89b098510e0ab63f54c9036e3f255b8f1edc37)]
-  Merge pull request [#137](https://github.com/Tomas2D/knex-firebird-dialect/issues/137) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.21.5 [[0678086](https://github.com/Tomas2D/knex-firebird-dialect/commit/0678086fdc079efbcebc830f6376afc5ede56d78)]
-  Merge pull request [#138](https://github.com/Tomas2D/knex-firebird-dialect/issues/138) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.21.5 [[1160a90](https://github.com/Tomas2D/knex-firebird-dialect/commit/1160a9041f6ff195316bfc742bc4f13c59946adb)]
-  Merge pull request [#139](https://github.com/Tomas2D/knex-firebird-dialect/issues/139) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.21.5 [[9de2b2b](https://github.com/Tomas2D/knex-firebird-dialect/commit/9de2b2b02fb25ea034202d0538cf2606a829afdc)]
-  Merge pull request [#130](https://github.com/Tomas2D/knex-firebird-dialect/issues/130) from Tomas2D/dependabot/npm_and_yarn/jest-29.5.0 [[90b87f9](https://github.com/Tomas2D/knex-firebird-dialect/commit/90b87f9ac3ec158de665b635317a6535207c75b7)]
-  Bump @babel/preset-env from 7.20.2 to 7.21.5 [[fbec849](https://github.com/Tomas2D/knex-firebird-dialect/commit/fbec84946e606c7515e106979cdd00e87007fbbf)]
-  Bump @babel/cli from 7.20.7 to 7.21.5 [[93db273](https://github.com/Tomas2D/knex-firebird-dialect/commit/93db273936a96182bd60d2f09db3f4c8611bc4f9)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.20.11 to 7.21.5 [[725a3c4](https://github.com/Tomas2D/knex-firebird-dialect/commit/725a3c43fbf92048b211cc23ff29b1c0d5c74b52)]
-  Bump @babel/core from 7.20.12 to 7.21.5 [[7631595](https://github.com/Tomas2D/knex-firebird-dialect/commit/763159577515f313eccde9c6ecc5d2627c8f6c19)]
-  Merge pull request [#133](https://github.com/Tomas2D/knex-firebird-dialect/issues/133) from Tomas2D/dependabot/npm_and_yarn/eslint-8.37.0 [[9bd19bf](https://github.com/Tomas2D/knex-firebird-dialect/commit/9bd19bffc6d522a961e3356e7df9e941e1030180)]
-  Bump eslint from 8.33.0 to 8.37.0 [[aa6f241](https://github.com/Tomas2D/knex-firebird-dialect/commit/aa6f24178bf337000cbf16afa9f2930ad438ecd3)]
-  Bump jest from 29.4.1 to 29.5.0 [[e85990e](https://github.com/Tomas2D/knex-firebird-dialect/commit/e85990e78725e5fba413f711b99e0ab53a1404d3)]
-  Merge pull request [#124](https://github.com/Tomas2D/knex-firebird-dialect/issues/124) from Tomas2D/dependabot/npm_and_yarn/node-firebird-1.1.5 [[76a28d8](https://github.com/Tomas2D/knex-firebird-dialect/commit/76a28d884b3c1e78eabffab258a59d77f83d9d7c)]
-  Merge pull request [#126](https://github.com/Tomas2D/knex-firebird-dialect/issues/126) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.21.0 [[c2ed05c](https://github.com/Tomas2D/knex-firebird-dialect/commit/c2ed05cd0a02168235b8f6f27826fecbc378cd77)]
-  Bump @babel/runtime from 7.20.13 to 7.21.0 [[d3b0afb](https://github.com/Tomas2D/knex-firebird-dialect/commit/d3b0afb342ac97d7e0a601c78236a1205616b805)]
-  Bump node-firebird from 1.1.4 to 1.1.5 [[b485d86](https://github.com/Tomas2D/knex-firebird-dialect/commit/b485d86808f27d1f2a1e3f3c18d543b6de5ebe61)]
-  Merge pull request [#121](https://github.com/Tomas2D/knex-firebird-dialect/issues/121) from Tomas2D/dependabot/npm_and_yarn/prettier-2.8.4 [[daa7cb4](https://github.com/Tomas2D/knex-firebird-dialect/commit/daa7cb441c31634a5b2000d750d447ac6ac90ab4)]
-  Bump prettier from 2.8.3 to 2.8.4 [[c934f07](https://github.com/Tomas2D/knex-firebird-dialect/commit/c934f07304b45401edd7fb3f1627a42c937ec959)]
-  Merge pull request [#115](https://github.com/Tomas2D/knex-firebird-dialect/issues/115) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.20.13 [[c4e5b3f](https://github.com/Tomas2D/knex-firebird-dialect/commit/c4e5b3f9158fcefa85d5727676c548eb10ed5fbb)]
-  Merge pull request [#116](https://github.com/Tomas2D/knex-firebird-dialect/issues/116) from Tomas2D/dependabot/npm_and_yarn/knex-2.4.2 [[0b2b160](https://github.com/Tomas2D/knex-firebird-dialect/commit/0b2b160369e13592d310099fb87aa3214cce202e)]
-  Merge pull request [#118](https://github.com/Tomas2D/knex-firebird-dialect/issues/118) from Tomas2D/dependabot/npm_and_yarn/jest-29.4.1 [[dd1499e](https://github.com/Tomas2D/knex-firebird-dialect/commit/dd1499e9c936190a86521add9a6a4ff66de00cf2)]
-  Merge pull request [#119](https://github.com/Tomas2D/knex-firebird-dialect/issues/119) from Tomas2D/dependabot/npm_and_yarn/eslint-8.33.0 [[2675a00](https://github.com/Tomas2D/knex-firebird-dialect/commit/2675a000f789e4d1d4cbab3cfdf298a2d540eaae)]
-  Bump eslint from 8.32.0 to 8.33.0 [[f2c9724](https://github.com/Tomas2D/knex-firebird-dialect/commit/f2c97245683d5ea4a9a4b29ebfd19426b4a79783)]
-  Bump jest from 29.4.0 to 29.4.1 [[2bb0e5c](https://github.com/Tomas2D/knex-firebird-dialect/commit/2bb0e5cc1d6c49c9c9f8dc977835d88428208479)]
-  Merge pull request [#117](https://github.com/Tomas2D/knex-firebird-dialect/issues/117) from Tomas2D/dependabot/npm_and_yarn/jest-29.4.0 [[b02a741](https://github.com/Tomas2D/knex-firebird-dialect/commit/b02a741bd8a9e163e118febc6ce1ec5eae8441bd)]
-  Bump jest from 29.3.1 to 29.4.0 [[c1d16b9](https://github.com/Tomas2D/knex-firebird-dialect/commit/c1d16b9b8d9dc13a3a2fe6b98cbeb32b21d03231)]
-  Bump knex from 2.4.1 to 2.4.2 [[5aeab59](https://github.com/Tomas2D/knex-firebird-dialect/commit/5aeab593ea5bca5335717d68e4174ef0334edac4)]
-  Bump @babel/runtime from 7.20.7 to 7.20.13 [[14210c0](https://github.com/Tomas2D/knex-firebird-dialect/commit/14210c07a5e6624fd156efc8bb8e4d6b38dc905d)]
-  Merge pull request [#114](https://github.com/Tomas2D/knex-firebird-dialect/issues/114) from Tomas2D/dependabot/npm_and_yarn/knex-2.4.1 [[cb42849](https://github.com/Tomas2D/knex-firebird-dialect/commit/cb4284976cd5ea7fc125343d979880122f5ce5b9)]
-  Merge pull request [#112](https://github.com/Tomas2D/knex-firebird-dialect/issues/112) from Tomas2D/dependabot/npm_and_yarn/eslint-8.32.0 [[47ab7b5](https://github.com/Tomas2D/knex-firebird-dialect/commit/47ab7b5f721bceaed8ec8100fd7e1db23d883b47)]
-  Merge pull request [#113](https://github.com/Tomas2D/knex-firebird-dialect/issues/113) from Tomas2D/dependabot/npm_and_yarn/prettier-2.8.3 [[66e8f32](https://github.com/Tomas2D/knex-firebird-dialect/commit/66e8f32b4e680aa34b4510b8a40fc9072932d6e6)]
-  Bump knex from 2.4.0 to 2.4.1 [[ea4361a](https://github.com/Tomas2D/knex-firebird-dialect/commit/ea4361ac3cf49ef5dc02d9a483d1acb6b5594804)]
-  Bump prettier from 2.8.2 to 2.8.3 [[6acf007](https://github.com/Tomas2D/knex-firebird-dialect/commit/6acf007f439b78e680c7fc6d2f4230aa9ecf9a1a)]
-  Bump eslint from 8.31.0 to 8.32.0 [[476e4ab](https://github.com/Tomas2D/knex-firebird-dialect/commit/476e4ab79fba638dae6532bdb59829fcd72a2d75)]
-  Merge pull request [#108](https://github.com/Tomas2D/knex-firebird-dialect/issues/108) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.20.12 [[3d837e8](https://github.com/Tomas2D/knex-firebird-dialect/commit/3d837e87cc7ca701adcd5b761ca93fd78ab36a43)]
-  Merge pull request [#109](https://github.com/Tomas2D/knex-firebird-dialect/issues/109) from Tomas2D/dependabot/npm_and_yarn/prettier-2.8.2 [[e1f5493](https://github.com/Tomas2D/knex-firebird-dialect/commit/e1f549333564bc26c4b5dd634fd76edb52e19ec1)]
-  Merge pull request [#111](https://github.com/Tomas2D/knex-firebird-dialect/issues/111) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.2.1 [[1c6b74a](https://github.com/Tomas2D/knex-firebird-dialect/commit/1c6b74ad7881f422cc626569a370846544c04d10)]
-  Merge pull request [#110](https://github.com/Tomas2D/knex-firebird-dialect/issues/110) from Tomas2D/dependabot/npm_and_yarn/knex-2.4.0 [[fae1371](https://github.com/Tomas2D/knex-firebird-dialect/commit/fae137155358eb7a57b8b7a91665f57fda2276f3)]
-  Bump eslint-plugin-jest from 27.2.0 to 27.2.1 [[c33ca43](https://github.com/Tomas2D/knex-firebird-dialect/commit/c33ca438a03fe300759cacb089bd79e0fb315ad2)]
-  Bump knex from 2.3.0 to 2.4.0 [[7c4e76e](https://github.com/Tomas2D/knex-firebird-dialect/commit/7c4e76eb0719ab5656252212cbe08f1e4c48a365)]
-  Bump prettier from 2.8.1 to 2.8.2 [[ba75919](https://github.com/Tomas2D/knex-firebird-dialect/commit/ba759195bbb99b045db221ed7cef172ccdfbdcb6)]
-  Bump @babel/core from 7.20.7 to 7.20.12 [[c07f2a2](https://github.com/Tomas2D/knex-firebird-dialect/commit/c07f2a2875bb350a71e7ffd5ed59317e3d13cb87)]
-  Merge pull request [#107](https://github.com/Tomas2D/knex-firebird-dialect/issues/107) from Tomas2D/dependabot/npm_and_yarn/json5-2.2.3 [[2f1ff6f](https://github.com/Tomas2D/knex-firebird-dialect/commit/2f1ff6fbd4c42d8c7c2a4216cedbdd74ed6816dd)]
-  Merge pull request [#104](https://github.com/Tomas2D/knex-firebird-dialect/issues/104) from Tomas2D/dependabot/npm_and_yarn/eslint-8.31.0 [[75b9c4f](https://github.com/Tomas2D/knex-firebird-dialect/commit/75b9c4f82b26a457040822304e7ae4f3c17aec68)]
-  Merge pull request [#105](https://github.com/Tomas2D/knex-firebird-dialect/issues/105) from Tomas2D/dependabot/npm_and_yarn/eslint-config-prettier-8.6.0 [[96bf08e](https://github.com/Tomas2D/knex-firebird-dialect/commit/96bf08e4f948112c69012747409876dd88ec675e)]
-  Merge pull request [#103](https://github.com/Tomas2D/knex-firebird-dialect/issues/103) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.2.0 [[36b1a59](https://github.com/Tomas2D/knex-firebird-dialect/commit/36b1a59b45e9d3be5e31b487155f85784075e87d)]
-  Merge pull request [#106](https://github.com/Tomas2D/knex-firebird-dialect/issues/106) from Tomas2D/dependabot/npm_and_yarn/husky-8.0.3 [[6b7323e](https://github.com/Tomas2D/knex-firebird-dialect/commit/6b7323ed420a02baf71c82102a0febfc3e5f85a9)]
-  Bump json5 from 2.2.1 to 2.2.3 [[550ee96](https://github.com/Tomas2D/knex-firebird-dialect/commit/550ee96adfdbabdc6dd90d38e4b1e3b14fcfb668)]
-  Bump husky from 8.0.2 to 8.0.3 [[f2cd6f6](https://github.com/Tomas2D/knex-firebird-dialect/commit/f2cd6f6b74d02a5be47585fb3f3c138f2acb2d80)]
-  Bump eslint-config-prettier from 8.5.0 to 8.6.0 [[eed2843](https://github.com/Tomas2D/knex-firebird-dialect/commit/eed2843e7073abc6d2010ede67d138a580fc8894)]
-  Bump eslint from 8.30.0 to 8.31.0 [[1e896ee](https://github.com/Tomas2D/knex-firebird-dialect/commit/1e896ee4136be6719e30ffb04b139c0748a1226e)]
-  Bump eslint-plugin-jest from 27.1.7 to 27.2.0 [[75ea7e9](https://github.com/Tomas2D/knex-firebird-dialect/commit/75ea7e9154e80151786a67d382f114ce22933c51)]
-  Merge pull request [#101](https://github.com/Tomas2D/knex-firebird-dialect/issues/101) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.20.11 [[ebd3a54](https://github.com/Tomas2D/knex-firebird-dialect/commit/ebd3a54bd835d7e5a77e317e88d43d569f41432c)]
-  Merge pull request [#95](https://github.com/Tomas2D/knex-firebird-dialect/issues/95) from Tomas2D/dependabot/npm_and_yarn/prettier-2.8.1 [[14324b4](https://github.com/Tomas2D/knex-firebird-dialect/commit/14324b494abda097ff6228315dc4d604c65e5748)]
-  Merge pull request [#102](https://github.com/Tomas2D/knex-firebird-dialect/issues/102) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.20.7 [[89becd7](https://github.com/Tomas2D/knex-firebird-dialect/commit/89becd7dbb7dbf1bc22995345d0e655e3ebf233f)]
-  Merge pull request [#97](https://github.com/Tomas2D/knex-firebird-dialect/issues/97) from Tomas2D/dependabot/npm_and_yarn/eslint-8.30.0 [[2e2c9ab](https://github.com/Tomas2D/knex-firebird-dialect/commit/2e2c9abd965d630a5dcb82b17b19b55c0c4a8278)]
-  Bump @babel/runtime from 7.20.6 to 7.20.7 [[ac691aa](https://github.com/Tomas2D/knex-firebird-dialect/commit/ac691aad231bb7e28f953dd85768227a22f02448)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.19.6 to 7.20.11 [[5d568ee](https://github.com/Tomas2D/knex-firebird-dialect/commit/5d568ee8762022ca9a4873787d8dfe911a9279cd)]
-  Merge pull request [#98](https://github.com/Tomas2D/knex-firebird-dialect/issues/98) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.20.7 [[c815160](https://github.com/Tomas2D/knex-firebird-dialect/commit/c81516066771bd5ddc41b419e0c7189d0d737666)]
-  Merge pull request [#100](https://github.com/Tomas2D/knex-firebird-dialect/issues/100) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.20.7 [[e1b79a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/e1b79a981652191b6b984ef9844b85a4a040e50e)]
-  Bump eslint from 8.28.0 to 8.30.0 [[af6074d](https://github.com/Tomas2D/knex-firebird-dialect/commit/af6074d0612552f9635fa34df729c3e65e3adcf1)]
-  Bump @babel/core from 7.20.5 to 7.20.7 [[4f1578f](https://github.com/Tomas2D/knex-firebird-dialect/commit/4f1578fe5f2f5da516b9f180c1178e110925a7aa)]
-  Bump @babel/cli from 7.19.3 to 7.20.7 [[70f8160](https://github.com/Tomas2D/knex-firebird-dialect/commit/70f8160bb9f4966d2749738f95d5101565ddde7d)]
-  Merge pull request [#96](https://github.com/Tomas2D/knex-firebird-dialect/issues/96) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.7 [[d50b712](https://github.com/Tomas2D/knex-firebird-dialect/commit/d50b712557925be576c4e8470768f3f90a3b46a5)]
-  Bump prettier from 2.8.0 to 2.8.1 [[d29bbc7](https://github.com/Tomas2D/knex-firebird-dialect/commit/d29bbc759cd756e4715d0392a1f3d263b525995a)]
-  Bump eslint-plugin-jest from 27.1.6 to 27.1.7 [[71295ca](https://github.com/Tomas2D/knex-firebird-dialect/commit/71295ca78bca13a167064ccf71842922657217fa)]
-  Merge pull request [#92](https://github.com/Tomas2D/knex-firebird-dialect/issues/92) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.20.5 [[f01d7df](https://github.com/Tomas2D/knex-firebird-dialect/commit/f01d7df0756a0fa136a6ab02fb917e35f4dee619)]
-  Merge pull request [#93](https://github.com/Tomas2D/knex-firebird-dialect/issues/93) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.20.6 [[2b4ad8b](https://github.com/Tomas2D/knex-firebird-dialect/commit/2b4ad8b630aca3f59b68363add16e54050398272)]
-  Bump @babel/runtime from 7.20.1 to 7.20.6 [[e6aef27](https://github.com/Tomas2D/knex-firebird-dialect/commit/e6aef2776dffa88fcd21b5d3720cb6cb0be2d9cf)]
-  Bump @babel/core from 7.20.2 to 7.20.5 [[b85d36a](https://github.com/Tomas2D/knex-firebird-dialect/commit/b85d36ae09abfd3a1543f4ca045b1b3a98cb03dc)]
-  Merge pull request [#91](https://github.com/Tomas2D/knex-firebird-dialect/issues/91) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.6 [[195adb0](https://github.com/Tomas2D/knex-firebird-dialect/commit/195adb098bd7a354ab40cd1d09c309f5f7bd35cf)]
-  Bump eslint-plugin-jest from 27.1.5 to 27.1.6 [[58b39b3](https://github.com/Tomas2D/knex-firebird-dialect/commit/58b39b3fd88540aa143918e09477c357853486cc)]
-  Merge pull request [#90](https://github.com/Tomas2D/knex-firebird-dialect/issues/90) from Tomas2D/dependabot/npm_and_yarn/prettier-2.8.0 [[2004b10](https://github.com/Tomas2D/knex-firebird-dialect/commit/2004b108bfafdb2b6b989757fea8c40ebc376cd1)]
-  Bump prettier from 2.7.1 to 2.8.0 [[6fa131b](https://github.com/Tomas2D/knex-firebird-dialect/commit/6fa131b486357a9a6e059e4d544f159fe89249d3)]
-  Merge pull request [#89](https://github.com/Tomas2D/knex-firebird-dialect/issues/89) from Tomas2D/dependabot/npm_and_yarn/eslint-8.28.0 [[81b0d68](https://github.com/Tomas2D/knex-firebird-dialect/commit/81b0d6860406a394546c8f89eb232beb5cc6aa57)]
-  Bump eslint from 8.27.0 to 8.28.0 [[268b228](https://github.com/Tomas2D/knex-firebird-dialect/commit/268b228ea1f0d25993ff1e6128b30c4d8e17035c)]
-  Merge pull request [#88](https://github.com/Tomas2D/knex-firebird-dialect/issues/88) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.5 [[4c8bb04](https://github.com/Tomas2D/knex-firebird-dialect/commit/4c8bb04da2d7b4e1348bb97411e3214d4e971050)]
-  Bump eslint-plugin-jest from 27.1.4 to 27.1.5 [[be4feea](https://github.com/Tomas2D/knex-firebird-dialect/commit/be4feea45503c10ddba72cf31ffce7e78cd4da1f)]
-  Merge pull request [#80](https://github.com/Tomas2D/knex-firebird-dialect/issues/80) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.20.2 [[208265c](https://github.com/Tomas2D/knex-firebird-dialect/commit/208265cf4455be31428afcd01a6cc3c18c6d551d)]
-  Merge pull request [#81](https://github.com/Tomas2D/knex-firebird-dialect/issues/81) from Tomas2D/dependabot/npm_and_yarn/eslint-8.27.0 [[65bbd1d](https://github.com/Tomas2D/knex-firebird-dialect/commit/65bbd1d0500b979740b4e55781674b5b34fcbb8d)]
-  Merge pull request [#85](https://github.com/Tomas2D/knex-firebird-dialect/issues/85) from Tomas2D/dependabot/npm_and_yarn/jest-29.3.1 [[3ba544c](https://github.com/Tomas2D/knex-firebird-dialect/commit/3ba544cb28cf1e61c05593c09db12138f0e3d0e0)]
-  Merge pull request [#87](https://github.com/Tomas2D/knex-firebird-dialect/issues/87) from Tomas2D/dependabot/npm_and_yarn/node-firebird-1.1.4 [[fc6169e](https://github.com/Tomas2D/knex-firebird-dialect/commit/fc6169e1621b3899f6083c8800d6d7db81bc8352)]
-  Merge pull request [#86](https://github.com/Tomas2D/knex-firebird-dialect/issues/86) from Tomas2D/dependabot/npm_and_yarn/husky-8.0.2 [[ef66516](https://github.com/Tomas2D/knex-firebird-dialect/commit/ef6651615f3962fc18e81bb24108e0667a1d69ef)]
-  Bump eslint from 8.26.0 to 8.27.0 [[dbafa4a](https://github.com/Tomas2D/knex-firebird-dialect/commit/dbafa4a167506023d9df357df243c85e98e2eb8b)]
-  Bump @babel/core from 7.19.6 to 7.20.2 [[bb4d026](https://github.com/Tomas2D/knex-firebird-dialect/commit/bb4d0260e6db937498e7e8a01ee9d457a5c7313e)]
-  Bump node-firebird from 1.1.1 to 1.1.4 [[478683b](https://github.com/Tomas2D/knex-firebird-dialect/commit/478683be05f045c03845e733efc012ceba770a2a)]
-  Bump husky from 8.0.1 to 8.0.2 [[81c9a07](https://github.com/Tomas2D/knex-firebird-dialect/commit/81c9a07ad25d52b8e6f538d09d4c3c296e165891)]
-  Merge pull request [#83](https://github.com/Tomas2D/knex-firebird-dialect/issues/83) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.4 [[67c8388](https://github.com/Tomas2D/knex-firebird-dialect/commit/67c838836e8111a31d10d057fca47edda455806d)]
-  Merge pull request [#84](https://github.com/Tomas2D/knex-firebird-dialect/issues/84) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.20.2 [[7c90c1e](https://github.com/Tomas2D/knex-firebird-dialect/commit/7c90c1edf0490ea8ae4f7dc6bd24ef07e6b816bb)]
-  Bump jest from 29.2.2 to 29.3.1 [[1080894](https://github.com/Tomas2D/knex-firebird-dialect/commit/10808943fe6b10fa1351ec21267c9e29c6f97e80)]
-  Bump @babel/preset-env from 7.19.4 to 7.20.2 [[a137663](https://github.com/Tomas2D/knex-firebird-dialect/commit/a137663bf91acf8bec6591e18f275e42131cb30f)]
-  Bump eslint-plugin-jest from 27.1.3 to 27.1.4 [[a30bc9e](https://github.com/Tomas2D/knex-firebird-dialect/commit/a30bc9e3809f48c6d448acbed7f57a211dd12864)]
-  Merge pull request [#79](https://github.com/Tomas2D/knex-firebird-dialect/issues/79) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.20.1 [[70d7c8f](https://github.com/Tomas2D/knex-firebird-dialect/commit/70d7c8fee5a9e670dc5825ab9be7e84742cc2eb1)]
-  Bump @babel/runtime from 7.20.0 to 7.20.1 [[3a3d4b8](https://github.com/Tomas2D/knex-firebird-dialect/commit/3a3d4b80074e6e765a1c947451b8d81b8f4a82ba)]


<a name="1.4.4"></a>
## 1.4.4 (2022-11-02)

### Added

- ✅ Improve code coverage [[794244e](https://github.com/Tomas2D/knex-firebird-dialect/commit/794244edf31669410b8eeefe78777670d2aee1d2)]

### Changed

- 🔧 Make node-firebird peer dependency [[3186ba8](https://github.com/Tomas2D/knex-firebird-dialect/commit/3186ba89b0853906513b9a16946c8d10f02ff598)]

### Fixed

- 🐛 Fix implementation of columnInfo [[a4c4b9c](https://github.com/Tomas2D/knex-firebird-dialect/commit/a4c4b9c842b3c8040da917f1b41116eba3df8760)]
- 🐛 Fix whereIn clause [[079d54f](https://github.com/Tomas2D/knex-firebird-dialect/commit/079d54f8c06fe0c46b3ba7057ae2a57eddba6824)]

### Miscellaneous

-  👷 Use .nvmrc file inside release action [[e80b445](https://github.com/Tomas2D/knex-firebird-dialect/commit/e80b445d020294d9add971a4df4355253cfa3054)]
-  👷 Switch to actions/checkout and setup v3 [[03a4b22](https://github.com/Tomas2D/knex-firebird-dialect/commit/03a4b2266ce5560da47d64489cb44bf099684a71)]


<a name="1.4.3"></a>
## 1.4.3 (2022-10-31)

### Fixed

- 🐛 Transaction processing (invalid property) [[f0ef64b](https://github.com/Tomas2D/knex-firebird-dialect/commit/f0ef64b23f1c68ecfb492b44892089331d679649)]

### Miscellaneous

-  Merge pull request [#75](https://github.com/Tomas2D/knex-firebird-dialect/issues/75) from Tomas2D/dependabot/npm_and_yarn/eslint-8.26.0 [[a563a8b](https://github.com/Tomas2D/knex-firebird-dialect/commit/a563a8b9403f28c3e53f553abf9b10d16eb24023)]
-  Bump eslint from 8.25.0 to 8.26.0 [[0a42256](https://github.com/Tomas2D/knex-firebird-dialect/commit/0a42256fa3540721b648f925355f1195d2816e61)]
-  Merge pull request [#77](https://github.com/Tomas2D/knex-firebird-dialect/issues/77) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.20.0 [[6f54fdc](https://github.com/Tomas2D/knex-firebird-dialect/commit/6f54fdc75320de4b4dbcb8fe40a661ac60c78b09)]
-  Bump @babel/runtime from 7.19.4 to 7.20.0 [[0c748ef](https://github.com/Tomas2D/knex-firebird-dialect/commit/0c748efab3271d18ad3e96d091a3d8615127d8ae)]
-  Merge pull request [#76](https://github.com/Tomas2D/knex-firebird-dialect/issues/76) from Tomas2D/dependabot/npm_and_yarn/jest-29.2.2 [[a0ab062](https://github.com/Tomas2D/knex-firebird-dialect/commit/a0ab062c92496b2db493fbc516403d992e768d6b)]
-  Bump jest from 29.2.1 to 29.2.2 [[75b69ed](https://github.com/Tomas2D/knex-firebird-dialect/commit/75b69ed15b418587564e2e93d7a2fba0e2922fdc)]
-  Merge pull request [#74](https://github.com/Tomas2D/knex-firebird-dialect/issues/74) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.19.6 [[75de875](https://github.com/Tomas2D/knex-firebird-dialect/commit/75de87594bfc6a5b6279f4294362f02882a803c0)]
-  Merge pull request [#73](https://github.com/Tomas2D/knex-firebird-dialect/issues/73) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.19.6 [[ee3abe6](https://github.com/Tomas2D/knex-firebird-dialect/commit/ee3abe65d5fbc64cecc12ab71c0356853a1106e1)]
-  Merge pull request [#72](https://github.com/Tomas2D/knex-firebird-dialect/issues/72) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.19.6 [[4c1970a](https://github.com/Tomas2D/knex-firebird-dialect/commit/4c1970aa6ecb106a2fe7fb4f8f818e83dad9fabf)]
-  Bump @babel/core from 7.19.3 to 7.19.6 [[b3a9453](https://github.com/Tomas2D/knex-firebird-dialect/commit/b3a9453691250438f41c696415ae87425f9a6aed)]
-  Bump @babel/plugin-transform-runtime from 7.19.1 to 7.19.6 [[fc9375e](https://github.com/Tomas2D/knex-firebird-dialect/commit/fc9375eea2c9c1278269014442c62af1fcd372ea)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.18.6 to 7.19.6 [[7e5f963](https://github.com/Tomas2D/knex-firebird-dialect/commit/7e5f963136d6fb539b7a07b9cd574d9010f9f647)]
-  Merge pull request [#70](https://github.com/Tomas2D/knex-firebird-dialect/issues/70) from Tomas2D/dependabot/npm_and_yarn/jest-29.2.1 [[b6a5dd5](https://github.com/Tomas2D/knex-firebird-dialect/commit/b6a5dd57d975bee6790a839a72d67194770711c0)]
-  Merge pull request [#71](https://github.com/Tomas2D/knex-firebird-dialect/issues/71) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.3 [[e802e62](https://github.com/Tomas2D/knex-firebird-dialect/commit/e802e6285b2a64ffe5947e43008d80933a53c483)]
-  Bump jest from 29.2.0 to 29.2.1 [[6dc45d5](https://github.com/Tomas2D/knex-firebird-dialect/commit/6dc45d530adb04a4c4e6fe81163a528df6c3e13d)]
-  Bump eslint-plugin-jest from 27.1.2 to 27.1.3 [[1f4b6f1](https://github.com/Tomas2D/knex-firebird-dialect/commit/1f4b6f139a34df5ff31306f5884873becadcdc3c)]
-  Merge pull request [#69](https://github.com/Tomas2D/knex-firebird-dialect/issues/69) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.2 [[c076480](https://github.com/Tomas2D/knex-firebird-dialect/commit/c0764809c23900538c729c14bf6c09983a6f7f8e)]
-  Merge pull request [#68](https://github.com/Tomas2D/knex-firebird-dialect/issues/68) from Tomas2D/dependabot/npm_and_yarn/jest-29.2.0 [[b795286](https://github.com/Tomas2D/knex-firebird-dialect/commit/b7952868341185c8f236e9dfc1469e955377bedc)]
-  Bump eslint-plugin-jest from 27.1.1 to 27.1.2 [[7175cc5](https://github.com/Tomas2D/knex-firebird-dialect/commit/7175cc5cc2fb2a2a1c0f1b1b933442a0de08f534)]
-  Bump jest from 29.1.2 to 29.2.0 [[b9a2b55](https://github.com/Tomas2D/knex-firebird-dialect/commit/b9a2b5535314d2fc3b285f5018e3cebf55c4986c)]


<a name="1.4.2"></a>
## 1.4.2 (2022-10-13)

### Fixed

- 🐛 Add retry mechanism on acquire a new connection [[aabbddb](https://github.com/Tomas2D/knex-firebird-dialect/commit/aabbddb9dbd0e00b20993af7476bca15b2f12bcc)]

### Miscellaneous

-  Merge pull request [#66](https://github.com/Tomas2D/knex-firebird-dialect/issues/66) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.19.4 [[ff03881](https://github.com/Tomas2D/knex-firebird-dialect/commit/ff03881ce3bf796bbd4cfd6addbe868f8a77ae90)]
-  Merge pull request [#67](https://github.com/Tomas2D/knex-firebird-dialect/issues/67) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.19.4 [[8ecf111](https://github.com/Tomas2D/knex-firebird-dialect/commit/8ecf11180aacb40114a45d89b3f375eee2bbe63a)]
-  Bump @babel/runtime from 7.19.0 to 7.19.4 [[3b2482c](https://github.com/Tomas2D/knex-firebird-dialect/commit/3b2482c88b9fa3eafb2a1b1bb2bee348633c822f)]
-  Bump @babel/preset-env from 7.19.3 to 7.19.4 [[ba82729](https://github.com/Tomas2D/knex-firebird-dialect/commit/ba82729f2cf381f9fa28459e142d7ecdc471a5aa)]
-  Merge pull request [#65](https://github.com/Tomas2D/knex-firebird-dialect/issues/65) from Tomas2D/dependabot/npm_and_yarn/eslint-8.25.0 [[fad3e55](https://github.com/Tomas2D/knex-firebird-dialect/commit/fad3e5563ce2469f6519f884540105bcca830aa9)]
-  Bump eslint from 8.24.0 to 8.25.0 [[1560b08](https://github.com/Tomas2D/knex-firebird-dialect/commit/1560b086aedd5d1a9cf08c468ce8cb900eb998d5)]
-  Merge pull request [#58](https://github.com/Tomas2D/knex-firebird-dialect/issues/58) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.19.3 [[bd66b74](https://github.com/Tomas2D/knex-firebird-dialect/commit/bd66b740dc040719f5cc48fa792bfc00bf22fb26)]
-  Merge pull request [#64](https://github.com/Tomas2D/knex-firebird-dialect/issues/64) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.1.1 [[f44c64b](https://github.com/Tomas2D/knex-firebird-dialect/commit/f44c64b3cd1e63085ade5420a7bfa6f6239908d2)]
-  Bump eslint-plugin-jest from 27.0.4 to 27.1.1 [[2d5e408](https://github.com/Tomas2D/knex-firebird-dialect/commit/2d5e408efe70417c5677248c4c8590a510fd2dc7)]
-  Merge pull request [#62](https://github.com/Tomas2D/knex-firebird-dialect/issues/62) from Tomas2D/dependabot/npm_and_yarn/jest-29.1.2 [[5830b54](https://github.com/Tomas2D/knex-firebird-dialect/commit/5830b547ac7d68fbcbcbd7a2ec484c4eaf5e46d5)]
-  Bump jest from 29.1.1 to 29.1.2 [[a1264a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/a1264a990578f3ccb1a25e745b9765f6ba433c22)]
-  Merge pull request [#60](https://github.com/Tomas2D/knex-firebird-dialect/issues/60) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.19.3 [[3841ca2](https://github.com/Tomas2D/knex-firebird-dialect/commit/3841ca213372bcba83253fc66e9b8e6fbd8cfd8e)]
-  Merge pull request [#61](https://github.com/Tomas2D/knex-firebird-dialect/issues/61) from Tomas2D/dependabot/npm_and_yarn/jest-29.1.1 [[fef8c00](https://github.com/Tomas2D/knex-firebird-dialect/commit/fef8c00b9d8eb9b077815656f4cbc75450c1e7a9)]
-  Bump jest from 29.0.3 to 29.1.1 [[eda68b8](https://github.com/Tomas2D/knex-firebird-dialect/commit/eda68b846fd401a6543486077e84691547af7edd)]
-  Merge pull request [#59](https://github.com/Tomas2D/knex-firebird-dialect/issues/59) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.19.3 [[9d644e0](https://github.com/Tomas2D/knex-firebird-dialect/commit/9d644e0cd836f6678bfd101f8fda82991672e588)]
-  Bump @babel/core from 7.19.1 to 7.19.3 [[c273c5b](https://github.com/Tomas2D/knex-firebird-dialect/commit/c273c5be77e4da0f869aeaaf39b8133b1e2a17a0)]
-  Bump @babel/preset-env from 7.19.1 to 7.19.3 [[cfa42bb](https://github.com/Tomas2D/knex-firebird-dialect/commit/cfa42bb102d7999ae94ac501c5e53e24ad3a5761)]
-  Bump @babel/cli from 7.18.10 to 7.19.3 [[1755d79](https://github.com/Tomas2D/knex-firebird-dialect/commit/1755d79db80b92a445731ef18be200346d2f1a7b)]
-  Merge pull request [#57](https://github.com/Tomas2D/knex-firebird-dialect/issues/57) from Tomas2D/dependabot/npm_and_yarn/eslint-8.24.0 [[4083dfb](https://github.com/Tomas2D/knex-firebird-dialect/commit/4083dfb9408cdc383ff94907f9f19c6c6b1e790a)]
-  Bump eslint from 8.23.1 to 8.24.0 [[8ad5159](https://github.com/Tomas2D/knex-firebird-dialect/commit/8ad51598320e2641f08e037217b4a7d426cd268e)]


<a name="1.4.1"></a>
## 1.4.1 (2022-09-16)

### Added

- ✅ Skip testing underlying node-firebird library [[0be1881](https://github.com/Tomas2D/knex-firebird-dialect/commit/0be188187849eed2a7282c230a7ad08271a6b41b)]
- ✅ Update Jest snapshots [[a988ef9](https://github.com/Tomas2D/knex-firebird-dialect/commit/a988ef96287ba6bdb8016d5331a270285e0900a1)]

### Changed

- ⬆️ Upgrade dependencies [[481d50c](https://github.com/Tomas2D/knex-firebird-dialect/commit/481d50cb2dcca0dcaa086a3631e9c716bdddd45b)]
- ⬆️ Upgrade dependencies [[ef2b622](https://github.com/Tomas2D/knex-firebird-dialect/commit/ef2b62209a86ee342f25cb2547b7cc2f3798a532)]

### Miscellaneous

-  Update node.js.yml [[7571dd2](https://github.com/Tomas2D/knex-firebird-dialect/commit/7571dd293a45e1b12fe9a58e98d665df0a074a7c)]
-  Update node.js.yml [[96a00fc](https://github.com/Tomas2D/knex-firebird-dialect/commit/96a00fc0ab2d6727428b3af4f04fb85cfe1d03b2)]
-  Merge pull request [#52](https://github.com/Tomas2D/knex-firebird-dialect/issues/52) from Tomas2D/dependabot/npm_and_yarn/eslint-8.23.1 [[ab4b56b](https://github.com/Tomas2D/knex-firebird-dialect/commit/ab4b56b2eb656ed6734c80a3ba524bf812b0443b)]
-  Merge pull request [#51](https://github.com/Tomas2D/knex-firebird-dialect/issues/51) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.0.4 [[f6dfd54](https://github.com/Tomas2D/knex-firebird-dialect/commit/f6dfd5430e97fbef36546c52b9c223838723d915)]
-  Merge pull request [#55](https://github.com/Tomas2D/knex-firebird-dialect/issues/55) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.19.1 [[67431c8](https://github.com/Tomas2D/knex-firebird-dialect/commit/67431c8a1430f309ba6dcef25b99569e3f00b673)]
-  Merge pull request [#56](https://github.com/Tomas2D/knex-firebird-dialect/issues/56) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.19.1 [[d4aba42](https://github.com/Tomas2D/knex-firebird-dialect/commit/d4aba4257893160faa6231dcd1c1b007af1beffa)]
-  Merge pull request [#50](https://github.com/Tomas2D/knex-firebird-dialect/issues/50) from Tomas2D/dependabot/npm_and_yarn/jest-29.0.3 [[4e75beb](https://github.com/Tomas2D/knex-firebird-dialect/commit/4e75beb3899ba6b8e2dcfa44737c7806c79c90b0)]
-  Merge pull request [#53](https://github.com/Tomas2D/knex-firebird-dialect/issues/53) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.19.1 [[54b13c1](https://github.com/Tomas2D/knex-firebird-dialect/commit/54b13c13960f4be8b111badbb56b0991c86efb3b)]
-  Merge pull request [#54](https://github.com/Tomas2D/knex-firebird-dialect/issues/54) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.19.1 [[52499ec](https://github.com/Tomas2D/knex-firebird-dialect/commit/52499ecb22afc7d74efc48b6edf732c329536c69)]
-  Bump eslint from 8.23.0 to 8.23.1 [[967f285](https://github.com/Tomas2D/knex-firebird-dialect/commit/967f28535b21e49f29959867f5343f465426812a)]
-  Bump @babel/plugin-transform-runtime from 7.18.10 to 7.19.1 [[28a3f02](https://github.com/Tomas2D/knex-firebird-dialect/commit/28a3f02f488ab19fdc7aeab72e43e7c6054af14b)]
-  Bump eslint-plugin-jest from 27.0.2 to 27.0.4 [[cdd5836](https://github.com/Tomas2D/knex-firebird-dialect/commit/cdd58363855eae9fdebfee3db9b1a6e34b92a70b)]
-  Bump jest from 29.0.2 to 29.0.3 [[84b2978](https://github.com/Tomas2D/knex-firebird-dialect/commit/84b2978380ff1542d72981d162327f7104022da9)]
-  Bump @babel/eslint-parser from 7.18.9 to 7.19.1 [[f25eedc](https://github.com/Tomas2D/knex-firebird-dialect/commit/f25eedcaf8f137ff81e21ed616f35ca5ba4877ba)]
-  Bump @babel/core from 7.19.0 to 7.19.1 [[4d470ad](https://github.com/Tomas2D/knex-firebird-dialect/commit/4d470addb2a08f2fb5846e9d725875ce0a3ed6be)]
-  Bump @babel/preset-env from 7.19.0 to 7.19.1 [[d946d48](https://github.com/Tomas2D/knex-firebird-dialect/commit/d946d482eded15253c99d90376d1ee5fcca9a870)]
-  Merge pull request [#46](https://github.com/Tomas2D/knex-firebird-dialect/issues/46) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.19.0 [[71bf597](https://github.com/Tomas2D/knex-firebird-dialect/commit/71bf597d2582256b97fd06cd504841a7ea102d9a)]
-  Merge pull request [#49](https://github.com/Tomas2D/knex-firebird-dialect/issues/49) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.0.2 [[4797c00](https://github.com/Tomas2D/knex-firebird-dialect/commit/4797c000d84a9a7affac9714d685676f89d40414)]
-  Bump eslint-plugin-jest from 27.0.1 to 27.0.2 [[5a7ed93](https://github.com/Tomas2D/knex-firebird-dialect/commit/5a7ed932b8c0fedb1fb7fc6183ec3c1f0e2f7d68)]
-  Merge pull request [#47](https://github.com/Tomas2D/knex-firebird-dialect/issues/47) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.19.0 [[f0446d9](https://github.com/Tomas2D/knex-firebird-dialect/commit/f0446d914ad5101fc70431f9da8f31d52d06384b)]
-  Merge pull request [#48](https://github.com/Tomas2D/knex-firebird-dialect/issues/48) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.19.0 [[a47f1dc](https://github.com/Tomas2D/knex-firebird-dialect/commit/a47f1dc7ef4d5a59878b340bbc03d5c82398e07c)]
-  Bump @babel/preset-env from 7.18.10 to 7.19.0 [[208df0d](https://github.com/Tomas2D/knex-firebird-dialect/commit/208df0de9bff673fabcbd741e235f5cc65533b3c)]
-  Bump @babel/runtime from 7.18.9 to 7.19.0 [[cc68d51](https://github.com/Tomas2D/knex-firebird-dialect/commit/cc68d51c93eb3e7893def8b9c102c0d27680ab61)]
-  Bump @babel/core from 7.18.13 to 7.19.0 [[bc7ef1f](https://github.com/Tomas2D/knex-firebird-dialect/commit/bc7ef1f8ddbc32e89bdbbb035820839d46b8132a)]
-  Merge pull request [#43](https://github.com/Tomas2D/knex-firebird-dialect/issues/43) from Tomas2D/dependabot/npm_and_yarn/jest-29.0.1 [[e957265](https://github.com/Tomas2D/knex-firebird-dialect/commit/e957265f542be907bcd7d49f582e905495581b6a)]
-  Merge pull request [#44](https://github.com/Tomas2D/knex-firebird-dialect/issues/44) from Tomas2D/dependabot/npm_and_yarn/eslint-8.23.0 [[f255198](https://github.com/Tomas2D/knex-firebird-dialect/commit/f255198c0d870313664bc0b2cac1ba042b3daf94)]
-  Bump eslint from 8.22.0 to 8.23.0 [[b51dc08](https://github.com/Tomas2D/knex-firebird-dialect/commit/b51dc080170eca776346e7877d35fdd347ec861b)]
-  Bump jest from 28.1.3 to 29.0.1 [[727648a](https://github.com/Tomas2D/knex-firebird-dialect/commit/727648ad129cc7923060157e80b472ce983fe40a)]
-  👷 Wait for Firebird to start before running tests [[5e65315](https://github.com/Tomas2D/knex-firebird-dialect/commit/5e65315a59e9bc83ca3ae4bcaa953df172f56c42)]
-  👷 Update the Firebird version from 3.0.7 to 3.0.10 [[c19b8e3](https://github.com/Tomas2D/knex-firebird-dialect/commit/c19b8e3e8d54331cdb12bba999d632734f2babd0)]
-  Merge pull request [#45](https://github.com/Tomas2D/knex-firebird-dialect/issues/45) from Tomas2D/dependabot/npm_and_yarn/knex-2.3.0 [[9da162d](https://github.com/Tomas2D/knex-firebird-dialect/commit/9da162d4971af742184ddaac967e153a0512081a)]
-  Bump knex from 2.2.0 to 2.3.0 [[c34f5ca](https://github.com/Tomas2D/knex-firebird-dialect/commit/c34f5ca65cfc8995ce8c8fbe7363a4fa4ed277d2)]
-  Merge pull request [#42](https://github.com/Tomas2D/knex-firebird-dialect/issues/42) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-27.0.1 [[352a810](https://github.com/Tomas2D/knex-firebird-dialect/commit/352a8104b2600511a14271a3ce1409e7005bc684)]
-  Bump eslint-plugin-jest from 26.8.3 to 27.0.1 [[9cbfaa6](https://github.com/Tomas2D/knex-firebird-dialect/commit/9cbfaa6a3436aa61a369a6f4c9f35782ae861004)]
-  Merge pull request [#40](https://github.com/Tomas2D/knex-firebird-dialect/issues/40) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.18.13 [[6f1397c](https://github.com/Tomas2D/knex-firebird-dialect/commit/6f1397cff94f2f4a8fd06d5b09945dd7d0d56565)]
-  Bump @babel/core from 7.18.10 to 7.18.13 [[f39d27a](https://github.com/Tomas2D/knex-firebird-dialect/commit/f39d27a532047cfacce8d1eae237686c8d8fb51b)]
-  Merge pull request [#37](https://github.com/Tomas2D/knex-firebird-dialect/issues/37) from Tomas2D/dependabot/npm_and_yarn/eslint-8.22.0 [[04d8883](https://github.com/Tomas2D/knex-firebird-dialect/commit/04d8883819a032752c46abe8a33d195f66692fab)]
-  Merge pull request [#38](https://github.com/Tomas2D/knex-firebird-dialect/issues/38) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.8.3 [[c17966c](https://github.com/Tomas2D/knex-firebird-dialect/commit/c17966cdac577dc415a288664c6a95baf32f4a93)]
-  Bump eslint from 8.21.0 to 8.22.0 [[e003da1](https://github.com/Tomas2D/knex-firebird-dialect/commit/e003da12422c13a48b4f28373c80856f2ed15493)]
-  Bump eslint-plugin-jest from 26.8.2 to 26.8.3 [[29d24b1](https://github.com/Tomas2D/knex-firebird-dialect/commit/29d24b17c2cd8fcae02032eb11a19fcfc69463ee)]
-  Merge pull request [#36](https://github.com/Tomas2D/knex-firebird-dialect/issues/36) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.8.2 [[cbf0aaf](https://github.com/Tomas2D/knex-firebird-dialect/commit/cbf0aafb75a06327d3414a362553b83a62afbb39)]
-  Bump eslint-plugin-jest from 26.8.1 to 26.8.2 [[0800c18](https://github.com/Tomas2D/knex-firebird-dialect/commit/0800c18741de26436a83a767ba4e78021ad53dce)]
-  Merge pull request [#35](https://github.com/Tomas2D/knex-firebird-dialect/issues/35) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.8.1 [[9d9f300](https://github.com/Tomas2D/knex-firebird-dialect/commit/9d9f300b5741d1bdc1bdc7627e3f6effafbc3399)]
-  Bump eslint-plugin-jest from 26.8.0 to 26.8.1 [[93c8352](https://github.com/Tomas2D/knex-firebird-dialect/commit/93c835208f0d293b971b3e1aefa9d1c07bf616cb)]
-  Merge pull request [#34](https://github.com/Tomas2D/knex-firebird-dialect/issues/34) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.8.0 [[ea4afff](https://github.com/Tomas2D/knex-firebird-dialect/commit/ea4afff33965eb578afcba96e5b6949283bce46b)]
-  Bump eslint-plugin-jest from 26.7.0 to 26.8.0 [[80883be](https://github.com/Tomas2D/knex-firebird-dialect/commit/80883be4a410b4ac3cc74f3798f90bdc3e02fe9b)]


<a name="1.4.0"></a>
## 1.4.0 (2022-08-03)

### Added

- ✅ Remove skipped test [[821e7bc](https://github.com/Tomas2D/knex-firebird-dialect/commit/821e7bce6c332f427f488b3949d240eece632bb0)]

### Changed

- ⬆️ Switch Node version to 16.16.0 [[e74a176](https://github.com/Tomas2D/knex-firebird-dialect/commit/e74a1767693ff3a7aa2c08948d7a4304471af501)]

### Miscellaneous

-  Merge pull request [#30](https://github.com/Tomas2D/knex-firebird-dialect/issues/30) from Tomas2D/dependabot/npm_and_yarn/eslint-8.21.0 [[b8e0a52](https://github.com/Tomas2D/knex-firebird-dialect/commit/b8e0a5238064d91105d11ce5b116d0f10d688d8b)]
-  Merge pull request [#33](https://github.com/Tomas2D/knex-firebird-dialect/issues/33) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.18.10 [[9db3b73](https://github.com/Tomas2D/knex-firebird-dialect/commit/9db3b73c41a6088720c4d1d7e95aa1b603bf24a2)]
-  Merge pull request [#31](https://github.com/Tomas2D/knex-firebird-dialect/issues/31) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.18.10 [[1a650ee](https://github.com/Tomas2D/knex-firebird-dialect/commit/1a650eea8583c88461beb37eaa5e9af67d6d3f7f)]
-  Merge pull request [#29](https://github.com/Tomas2D/knex-firebird-dialect/issues/29) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.18.10 [[0cc6d23](https://github.com/Tomas2D/knex-firebird-dialect/commit/0cc6d238aa6dd86d055501e2eb1b01feecf150c9)]
-  Merge pull request [#32](https://github.com/Tomas2D/knex-firebird-dialect/issues/32) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.18.10 [[ae96d1f](https://github.com/Tomas2D/knex-firebird-dialect/commit/ae96d1f786b4f0d29d9a2ba82cd7c85ceb4c0067)]
-  Bump eslint from 8.20.0 to 8.21.0 [[cf53be2](https://github.com/Tomas2D/knex-firebird-dialect/commit/cf53be28f811df402332f303c32143ecf7a83e22)]
-  Bump @babel/core from 7.18.9 to 7.18.10 [[84f3700](https://github.com/Tomas2D/knex-firebird-dialect/commit/84f37004dcf78ccc2535a0cd2d8a6b1207790d57)]
-  Bump @babel/plugin-transform-runtime from 7.18.9 to 7.18.10 [[9989c06](https://github.com/Tomas2D/knex-firebird-dialect/commit/9989c0623594a72d5398f4e4d8168907e9cbf24e)]
-  Bump @babel/cli from 7.18.9 to 7.18.10 [[c223551](https://github.com/Tomas2D/knex-firebird-dialect/commit/c22355163ba6899f3f0012c44286cd60bfe1623e)]
-  Bump @babel/preset-env from 7.18.9 to 7.18.10 [[b345b23](https://github.com/Tomas2D/knex-firebird-dialect/commit/b345b23fba9167cc2aa291d571ab2a809f98c894)]
-  Merge pull request [#28](https://github.com/Tomas2D/knex-firebird-dialect/issues/28) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.7.0 [[88394fc](https://github.com/Tomas2D/knex-firebird-dialect/commit/88394fcf33286e3aff611589ed0fbdd3f5289bce)]
-  Bump eslint-plugin-jest from 26.6.0 to 26.7.0 [[3ed2cd2](https://github.com/Tomas2D/knex-firebird-dialect/commit/3ed2cd27776b297b188a13617029a3d7aec9daf6)]
-  Merge pull request [#19](https://github.com/Tomas2D/knex-firebird-dialect/issues/19) from Tomas2D/dependabot/npm_and_yarn/knex-2.2.0 [[64a94c5](https://github.com/Tomas2D/knex-firebird-dialect/commit/64a94c5836740540eb4bf8581a26e829afeb9f80)]
-  Merge pull request [#21](https://github.com/Tomas2D/knex-firebird-dialect/issues/21) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.18.9 [[242511b](https://github.com/Tomas2D/knex-firebird-dialect/commit/242511b74d0726246e8af087f990b92a520e9285)]
-  Merge pull request [#25](https://github.com/Tomas2D/knex-firebird-dialect/issues/25) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.18.9 [[2f56bf4](https://github.com/Tomas2D/knex-firebird-dialect/commit/2f56bf464489b31a3d97f27a89e3e1c137fa589e)]
-  Merge pull request [#27](https://github.com/Tomas2D/knex-firebird-dialect/issues/27) from Tomas2D/dependabot/npm_and_yarn/husky-8.0.1 [[5ac097f](https://github.com/Tomas2D/knex-firebird-dialect/commit/5ac097f9934b3b86453a28853e24463fb3b1ee87)]
-  Bump @babel/runtime from 7.18.6 to 7.18.9 [[a05092a](https://github.com/Tomas2D/knex-firebird-dialect/commit/a05092a9d69fc98da95c40d53399599bee9f7622)]
-  Bump knex from 0.95.15 to 2.2.0 [[3d3375e](https://github.com/Tomas2D/knex-firebird-dialect/commit/3d3375ef3fb14f150193b185baff42df18c9a799)]
-  👷 Public a new version on tag push only [[6438e26](https://github.com/Tomas2D/knex-firebird-dialect/commit/6438e26711222dd23098a182981ad423cb439001)]
-  Bump husky from 7.0.4 to 8.0.1 [[8591560](https://github.com/Tomas2D/knex-firebird-dialect/commit/859156094824a10b8b4798b9abb95ac62d217af8)]
-  Bump @babel/cli from 7.18.6 to 7.18.9 [[855df0a](https://github.com/Tomas2D/knex-firebird-dialect/commit/855df0ac98df8bfaa9eb826e2be842ed2f4837ad)]


<a name="1.3.1"></a>
## 1.3.1 (2022-07-20)

### Added

- ✅ Add more tests [[655c1e4](https://github.com/Tomas2D/knex-firebird-dialect/commit/655c1e42528fe6a6f9e4ac2402470e616e8150c0)]
- ✨ Add support for add/drop/alter columns [[9bb2e08](https://github.com/Tomas2D/knex-firebird-dialect/commit/9bb2e08a094c5e0f672e4b556021c29a0f958dd4)]
- ✨ Handle nullable and non-nullable columns, including primary keys [[793b3b5](https://github.com/Tomas2D/knex-firebird-dialect/commit/793b3b59d336d965f95dc079306ec4f0d5198379)]

### Changed

- 🔧 Update Knex version in peer dependencies [[2ad900a](https://github.com/Tomas2D/knex-firebird-dialect/commit/2ad900a7847655556aacb3a203a75ebcfe1d9e7a)]

### Miscellaneous

-  Merge pull request [#26](https://github.com/Tomas2D/knex-firebird-dialect/issues/26) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.18.9 [[3a5ec67](https://github.com/Tomas2D/knex-firebird-dialect/commit/3a5ec67ef4bee4653c09e5fafb6ecb52ac05ed52)]
-  Bump @babel/core from 7.18.6 to 7.18.9 [[f912210](https://github.com/Tomas2D/knex-firebird-dialect/commit/f912210d6bc9ecfb931c5d2dd97de35984b3271c)]


<a name="1.3.0"></a>
## 1.3.0 (2022-07-20)

### Changed

- ⬇️ Downgrade Husky [[2dc6e53](https://github.com/Tomas2D/knex-firebird-dialect/commit/2dc6e53cdc27038971052c5b61b06aa29555d22a)]
- 🔧 Setup Dependabot auto updates [[1cfc800](https://github.com/Tomas2D/knex-firebird-dialect/commit/1cfc80048e7f1b5c8f5f0f56221685471c51858f)]

### Fixed

- 🐛 Add missing parameter in TableCompiler [[6ef71d9](https://github.com/Tomas2D/knex-firebird-dialect/commit/6ef71d9d2746b3067b19b4d664c43272d39e2e75)]

### Miscellaneous

-  Merge pull request [#22](https://github.com/Tomas2D/knex-firebird-dialect/issues/22) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.18.9 [[fca2380](https://github.com/Tomas2D/knex-firebird-dialect/commit/fca238063327b2894402918b086e36dbf8c300e6)]
-  Merge pull request [#23](https://github.com/Tomas2D/knex-firebird-dialect/issues/23) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.18.9 [[a7ad544](https://github.com/Tomas2D/knex-firebird-dialect/commit/a7ad5448ad6a999e6cb35add81f50a5526f0d1cf)]
-  Merge pull request [#20](https://github.com/Tomas2D/knex-firebird-dialect/issues/20) from Tomas2D/dependabot/npm_and_yarn/babel/eslint-parser-7.18.9 [[e95e0f0](https://github.com/Tomas2D/knex-firebird-dialect/commit/e95e0f04b484271be74a6b7faa22d99511beb6b4)]
-  Merge pull request [#11](https://github.com/Tomas2D/knex-firebird-dialect/issues/11) from Tomas2D/dependabot/npm_and_yarn/husky-8.0.1 [[13e7e61](https://github.com/Tomas2D/knex-firebird-dialect/commit/13e7e6131ab60b3e2aac7cc1f24b9ed21c2c7de4)]
-  Bump @babel/plugin-transform-runtime from 7.18.6 to 7.18.9 [[e410b32](https://github.com/Tomas2D/knex-firebird-dialect/commit/e410b3264f13606f103fd78d5c7c4c7deb37abeb)]
-  Bump @babel/preset-env from 7.18.6 to 7.18.9 [[af6f701](https://github.com/Tomas2D/knex-firebird-dialect/commit/af6f70190eb47b71b9eeee3930bea1929d4701df)]
-  Bump @babel/eslint-parser from 7.18.2 to 7.18.9 [[ac0f64c](https://github.com/Tomas2D/knex-firebird-dialect/commit/ac0f64cb842195f43e992c877679655cd16659bf)]
-  Merge pull request [#18](https://github.com/Tomas2D/knex-firebird-dialect/issues/18) from Tomas2D/dependabot/npm_and_yarn/eslint-8.20.0 [[fc9ac1f](https://github.com/Tomas2D/knex-firebird-dialect/commit/fc9ac1fef6f22282f9548d41ca2bc4e0b6880e8b)]
-  Bump eslint from 8.19.0 to 8.20.0 [[ccc83b5](https://github.com/Tomas2D/knex-firebird-dialect/commit/ccc83b52990e1ab64ef12afdea75d6e65e321670)]
-  Merge pull request [#16](https://github.com/Tomas2D/knex-firebird-dialect/issues/16) from Tomas2D/dependabot/npm_and_yarn/jest-28.1.3 [[4135dd9](https://github.com/Tomas2D/knex-firebird-dialect/commit/4135dd9414289c1efd11e1524b99ddf5f3e875b2)]
-  Merge pull request [#17](https://github.com/Tomas2D/knex-firebird-dialect/issues/17) from Tomas2D/dependabot/npm_and_yarn/eslint-plugin-jest-26.6.0 [[27e099a](https://github.com/Tomas2D/knex-firebird-dialect/commit/27e099a997aa42d81e49fd586e2e53662a7f192a)]
-  Bump husky from 7.0.4 to 8.0.1 [[e02abbd](https://github.com/Tomas2D/knex-firebird-dialect/commit/e02abbd002e35505b7570348da22114153350924)]
-  Bump jest from 27.5.1 to 28.1.3 [[f6d01bf](https://github.com/Tomas2D/knex-firebird-dialect/commit/f6d01bfee6291186a7e116fb2cd496075a9e7b68)]
-  Merge pull request [#6](https://github.com/Tomas2D/knex-firebird-dialect/issues/6) from Tomas2D/dependabot/npm_and_yarn/eslint-8.19.0 [[9f0d3a5](https://github.com/Tomas2D/knex-firebird-dialect/commit/9f0d3a533f5f55ccd661d2a9f042bef9ae83f10b)]
-  Merge pull request [#14](https://github.com/Tomas2D/knex-firebird-dialect/issues/14) from Tomas2D/dependabot/npm_and_yarn/babel/runtime-7.18.6 [[8c65802](https://github.com/Tomas2D/knex-firebird-dialect/commit/8c6580234043cb82af5f5d2827955daad67474cb)]
-  Bump eslint-plugin-jest from 26.5.3 to 26.6.0 [[a8a49e1](https://github.com/Tomas2D/knex-firebird-dialect/commit/a8a49e118340d28e28b348895542b17d913cf47a)]
-  Merge pull request [#8](https://github.com/Tomas2D/knex-firebird-dialect/issues/8) from Tomas2D/dependabot/npm_and_yarn/babel/core-7.18.6 [[91960fb](https://github.com/Tomas2D/knex-firebird-dialect/commit/91960fb605073dda4d27203ac617c78041abbf84)]
-  Merge pull request [#13](https://github.com/Tomas2D/knex-firebird-dialect/issues/13) from Tomas2D/dependabot/npm_and_yarn/babel/cli-7.18.6 [[0961102](https://github.com/Tomas2D/knex-firebird-dialect/commit/09611020a346d15304b5f6e6a6d229d934f38a3b)]
-  Merge pull request [#12](https://github.com/Tomas2D/knex-firebird-dialect/issues/12) from Tomas2D/dependabot/npm_and_yarn/babel/preset-env-7.18.6 [[33a12a9](https://github.com/Tomas2D/knex-firebird-dialect/commit/33a12a9a71a18a24dd1396e52fd7ca86f9aedcf8)]
-  Merge pull request [#9](https://github.com/Tomas2D/knex-firebird-dialect/issues/9) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-runtime-7.18.6 [[f59b392](https://github.com/Tomas2D/knex-firebird-dialect/commit/f59b39225f78b6efa3fdd12ce441abbd9784c64c)]
-  Bump eslint from 7.32.0 to 8.19.0 [[c70f1eb](https://github.com/Tomas2D/knex-firebird-dialect/commit/c70f1ebecffe5c84dbc1b1f50684d95a525fa1d1)]
-  Bump @babel/runtime from 7.18.3 to 7.18.6 [[95eaf4b](https://github.com/Tomas2D/knex-firebird-dialect/commit/95eaf4bcab23149236cd3d4d105ba8083794bd84)]
-  Bump @babel/cli from 7.17.10 to 7.18.6 [[e12c55e](https://github.com/Tomas2D/knex-firebird-dialect/commit/e12c55ec81bc0f128dde1cb064a9696c36ffc2de)]
-  Bump @babel/core from 7.18.5 to 7.18.6 [[0525d8d](https://github.com/Tomas2D/knex-firebird-dialect/commit/0525d8d2ed6145b4840e23efb46d4d3556746d89)]
-  Bump @babel/preset-env from 7.18.2 to 7.18.6 [[3bdf058](https://github.com/Tomas2D/knex-firebird-dialect/commit/3bdf058771b95e1d0a7b823170549df98a6fb4b7)]
-  Merge pull request [#10](https://github.com/Tomas2D/knex-firebird-dialect/issues/10) from Tomas2D/dependabot/npm_and_yarn/babel/plugin-transform-modules-commonjs-7.18.6 [[417638d](https://github.com/Tomas2D/knex-firebird-dialect/commit/417638d63520a02ac40cb2c99c94694d3b64972d)]
-  Bump @babel/plugin-transform-runtime from 7.18.5 to 7.18.6 [[56d5247](https://github.com/Tomas2D/knex-firebird-dialect/commit/56d5247470887872bd131a984b528d2a5b3e42ea)]
-  Bump @babel/plugin-transform-modules-commonjs from 7.18.2 to 7.18.6 [[a97d031](https://github.com/Tomas2D/knex-firebird-dialect/commit/a97d031e95523aaaab69ad31627cc7384c493a35)]


<a name="1.2.1"></a>
## 1.2.1 (2022-06-25)

### Added

- 👷‍♂️ Update Github action [[dd63cc7](https://github.com/Tomas2D/knex-firebird-dialect/commit/dd63cc77de34ff23d9d8727c768ca9fa506179c0)]


<a name="1.2.0"></a>
## 1.2.0 (2022-06-25)

### Changed

- ⬆️ Update dependencies [[c01baa8](https://github.com/Tomas2D/knex-firebird-dialect/commit/c01baa83c09094ec2de705c4c411131aabb6a479)]

### Fixed

- 🐛 Handle blobs parsing [[68e0093](https://github.com/Tomas2D/knex-firebird-dialect/commit/68e009398f6d3e4f87276bb44d9265fd75f79602)]
- 🐛 Update string comparison in DDL [[0a2eaf4](https://github.com/Tomas2D/knex-firebird-dialect/commit/0a2eaf4853a0af4158bf858409f8dc1149cc8de9)]


<a name="1.1.8"></a>
## 1.1.8 (2022-03-30)

### Changed

- ⬆️ Update knex and eslint [[6cfc635](https://github.com/Tomas2D/knex-firebird-dialect/commit/6cfc63568f602ddf883010226e5b9b4f67848583)]
- 🔧 Update minor version of node [[5ee0ee4](https://github.com/Tomas2D/knex-firebird-dialect/commit/5ee0ee4dd41cb36f885280880581a3bec92f307e)]

### Miscellaneous

-  Merge pull request [#4](https://github.com/Tomas2D/knex-firebird-dialect/issues/4) from Tomas2D/dependabot/npm_and_yarn/minimist-1.2.6 [[8d88d5b](https://github.com/Tomas2D/knex-firebird-dialect/commit/8d88d5bb9d2940bc073f04022a91d1c80678fe58)]
-  Bump minimist from 1.2.5 to 1.2.6 [[55c07ad](https://github.com/Tomas2D/knex-firebird-dialect/commit/55c07ada4ce846204d6f569017140a646ab756f8)]


<a name="1.1.7"></a>
## 1.1.7 (2022-03-19)

### Changed

- ⬆️ Upgrade dependencies [[b3917f7](https://github.com/Tomas2D/knex-firebird-dialect/commit/b3917f7424101f228c9621e8a7f0f6cef8e74dae)]


<a name="1.1.6"></a>
## 1.1.6 (2021-12-12)

### Changed

- ⬆️ Update dependencies [[13548e8](https://github.com/Tomas2D/knex-firebird-dialect/commit/13548e88aee1a69c8bc3f7331595f404c9096346)]
- ⬆️ Upgrade node-firebird (driver) [[fcea29a](https://github.com/Tomas2D/knex-firebird-dialect/commit/fcea29a7ddec3822c5840f0732a97d60139b9737)]

### Miscellaneous

- 📝 Add notice about CommonJS require syntax [[e71211c](https://github.com/Tomas2D/knex-firebird-dialect/commit/e71211c010cc669d8097f1554503fd98a5ca42e7)]


<a name="1.1.5"></a>
## 1.1.5 (2021-10-11)

### Changed

- ⬆️ Upgrade dependencies to fix security issues [[8fc7dd8](https://github.com/Tomas2D/knex-firebird-dialect/commit/8fc7dd8b6c451cccb53a06964f7ce4f77d3d7757)]

<a name="1.1.4"></a>
## 1.1.4 (2021-08-24)

### Changed

- 💬 Update README [[0dfef77](https://github.com/Tomas2D/knex-firebird-dialect/commit/0dfef778342c878fcd38712c89257fad8841987f)]

### Miscellaneous

-  👷 Package release on npm [[a1683f0](https://github.com/Tomas2D/knex-firebird-dialect/commit/a1683f0d53f37959723df0e5e3ad71470e1be71b)]
-  👷 Add test coverage into github actions [[7c5ce38](https://github.com/Tomas2D/knex-firebird-dialect/commit/7c5ce38b41e943ae646b9a50bbf3d286a04a78bb)]
-  👷 Add test coverage into github actions [[ae206ec](https://github.com/Tomas2D/knex-firebird-dialect/commit/ae206ecd76fae517978fa6f9cc219b683da02aa8)]


<a name="1.1.3"></a>
## 1.1.3 (2021-08-24)

### Added

- ✅ Add test coverage [[42bea42](https://github.com/Tomas2D/knex-firebird-dialect/commit/42bea427b4c333e93568f89c1c647df8e6cbad4d)]

### Changed

- ⬆️ Upgrade deps [[70c9b18](https://github.com/Tomas2D/knex-firebird-dialect/commit/70c9b18d8f19ac155ae9aa9d64a97c1802b0beed)]
- 🔧 Update jest config, update pipeline timeout [[db9258a](https://github.com/Tomas2D/knex-firebird-dialect/commit/db9258aa83319b8d53122aa0f0495e299b3bd1e8)]

### Fixed

- 🐛 Fix query on transaction [[9f7199f](https://github.com/Tomas2D/knex-firebird-dialect/commit/9f7199f6a6ce9d325f9402741f0aa848aa29e5fe)]


<a name="1.1.2"></a>
## 1.1.2 (2021-08-10)

### Changed

- 🔧 Add .nvmrc [[8af2fb3](https://github.com/Tomas2D/knex-firebird-dialect/commit/8af2fb360f7a96a49a59b37a431d2d11d0a47bac)]

### Fixed

- 🐛 Auto convert varchar from buffer to string [[4344570](https://github.com/Tomas2D/knex-firebird-dialect/commit/434457055b597978e0c8b61dc3b90cb0cdb409bb)]


<a name="1.1.1"></a>
## 1.1.1 (2021-08-10)

### Changed

- 🎨 Use @babel/eslint-parser [[e9a5fac](https://github.com/Tomas2D/knex-firebird-dialect/commit/e9a5fac270f2e0712fa6aaf91df963d974fb437d)]


<a name="1.1.0"></a>
## 1.1.0 (2021-08-09)

### Changed

- ♻️ Do not auto convert blobs to strings [[50b75c6](https://github.com/Tomas2D/knex-firebird-dialect/commit/50b75c6934ed8c8737f970f85f30adaf1f770f51)]

### Miscellaneous

- 🗑️ Remove unused dependencies [[dbf76ae](https://github.com/Tomas2D/knex-firebird-dialect/commit/dbf76ae1cfafcb292ad4e668e4deecc14557104b)]


<a name="1.0.1"></a>
## 1.0.1 (2021-08-06)

### Added

- ✨ Add GitHub action [[1953058](https://github.com/Tomas2D/knex-firebird-dialect/commit/1953058e76e4e7c80e533a8e3d2d02d91591e71c)]

### Miscellaneous

- 📦 Remove unused code from npm package [[6feb83c](https://github.com/Tomas2D/knex-firebird-dialect/commit/6feb83cfe5aa6cdd602b1388bb9b7fb70128c295)]


<a name="1.0.0"></a>
## 1.0.0 (2021-08-06)

### Added

- 🎉 Init project [[840ef3e](https://github.com/Tomas2D/knex-firebird-dialect/commit/840ef3e833b8d910ff66998f989fd505cf9db3db)]


