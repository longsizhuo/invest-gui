# Changelog

## [0.4.1](https://github.com/longsizhuo/invest-gui/compare/v0.4.0...v0.4.1) (2026-12-20)


### Bug Fixes

* **holdings:** confirm model destination for both preview and import ([#25](https://github.com/longsizhuo/invest-gui/issues/25)) ([dc6ab6b](https://github.com/longsizhuo/invest-gui/commit/dc6ab6b3430b47d1c5f30a6d43d57d8e66f0aee4))

## [0.4.0](https://github.com/longsizhuo/invest-gui/compare/v0.3.0...v0.4.0) (2026-10-08)


### Features

* **accuracy:** consume verdict_review summary split by source ([#21](https://github.com/longsizhuo/invest-gui/issues/21)) ([9bc6a30](https://github.com/longsizhuo/invest-gui/commit/9bc6a30097ad1e94c6f1ee6336015aa63fc8283a))
* **accuracy:** show weekend duplicates excluded from the verdict_review summary ([#22](https://github.com/longsizhuo/invest-gui/issues/22)) ([b5b95c2](https://github.com/longsizhuo/invest-gui/commit/b5b95c2e3fb4215e1f75abdf99c7b3738a20817e))
* **committee:** show the backend's same-kind verdict lookup ([#23](https://github.com/longsizhuo/invest-gui/issues/23)) ([257ccbb](https://github.com/longsizhuo/invest-gui/commit/257ccbb01cbfb8c910aada09af32ca148226ecbb))


### Bug Fixes

* **settings:** config 卡非 bool/enum 值改文本输入,不再错渲染成布尔开关 ([829ca9a](https://github.com/longsizhuo/invest-gui/commit/829ca9ab5f739855ac09d376c2120cd9fb70ed24))


### Docs

* **holdings:** 智能导入页加截图→AI助手转文字提示(B2) ([5fcf26a](https://github.com/longsizhuo/invest-gui/commit/5fcf26a16b34dbe01d939d558a3f915916c8a0e8))
* **holdings:** 智能导入页加截图提示(B2 配套) ([ef77047](https://github.com/longsizhuo/invest-gui/commit/ef77047a78bac913b798ea9e14afa1fa1eb1b8d3))

## [0.3.0](https://github.com/longsizhuo/invest-gui/compare/v0.2.1...v0.3.0) (2026-06-29)


### Features

* **gui:** 纪律台账 + 智能持仓导入两个面板 (对齐后端 [#115](https://github.com/longsizhuo/invest-gui/issues/115)/[#120](https://github.com/longsizhuo/invest-gui/issues/120)) ([d674301](https://github.com/longsizhuo/invest-gui/commit/d6743019ae0ec97ddc626c50c97522652bec8e89))
* **gui:** 纪律台账 + 智能持仓导入两个面板(对齐后端 [#115](https://github.com/longsizhuo/invest-gui/issues/115)/[#120](https://github.com/longsizhuo/invest-gui/issues/120)) ([fe3a3d3](https://github.com/longsizhuo/invest-gui/commit/fe3a3d30db3d8440ed87cdd747f47d4a943f1a31))

## [0.2.1](https://github.com/longsizhuo/invest-gui/compare/v0.2.0...v0.2.1) (2026-06-25)


### Bug Fixes

* **gui:** 联调 bug 合修（[#3](https://github.com/longsizhuo/invest-gui/issues/3) [#4](https://github.com/longsizhuo/invest-gui/issues/4) [#5](https://github.com/longsizhuo/invest-gui/issues/5) [#6](https://github.com/longsizhuo/invest-gui/issues/6) + [#7](https://github.com/longsizhuo/invest-gui/issues/7) 部分） ([#15](https://github.com/longsizhuo/invest-gui/issues/15)) ([8a916d4](https://github.com/longsizhuo/invest-gui/commit/8a916d4ccf12c15441a6695ea2795a4abe2d3d64))

## [0.2.0](https://github.com/longsizhuo/invest-gui/compare/v0.1.0...v0.2.0) (2026-06-23)


### Features

* **committee:** 解析展示后端 v0.6 确定性事实块 + 拆方向锁文案对齐 ([ce6cd9b](https://github.com/longsizhuo/invest-gui/commit/ce6cd9b176928970a6d851b882241dcc50781ab7))
* **settings:** 委员会配置区 — 读写 /api/config（config-via-API） ([#13](https://github.com/longsizhuo/invest-gui/issues/13)) ([849d73f](https://github.com/longsizhuo/invest-gui/commit/849d73f67b2858f762adc492957476198b71eefa))


### Bug Fixes

* **api-client:** use PATCH for updateTradeStatus to match backend route ([b632550](https://github.com/longsizhuo/invest-gui/commit/b632550d7fa4017ba6e096a5bfb4a1f3ee1acbbe))
* **public-stats:** fetch in useEffect + add vitest test ([#8](https://github.com/longsizhuo/invest-gui/issues/8)) ([9e1feec](https://github.com/longsizhuo/invest-gui/commit/9e1feec465420757f0493e7cd85b6df0b8f56158))
