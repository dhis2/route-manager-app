# [100.9.0](https://github.com/dhis2/route-manager-app/compare/v100.8.2...v100.9.0) (2026-12-14)


### Features

* add header and query param auth schemes ([c31952b](https://github.com/dhis2/route-manager-app/commit/c31952b9130aedc753f2a4f516ea334f827209ba))
* declutter route form ([67a8907](https://github.com/dhis2/route-manager-app/commit/67a89076d056f844349554c9a251805bff8e6331))

## [100.8.2](https://github.com/dhis2/route-manager-app/compare/v100.8.1...v100.8.2) (2026-10-07)


### Bug Fixes

* **i18n:** correct transifex resource id ([715c51e](https://github.com/dhis2/route-manager-app/commit/715c51eafeba941d44a19d63e37f1403711e4bab))

## [100.8.1](https://github.com/dhis2/route-manager-app/compare/v100.8.0...v100.8.1) (2026-10-07)


### Bug Fixes

* **i18n:** enable transifex ([d826858](https://github.com/dhis2/route-manager-app/commit/d8268584d658c5b5d6a5f1a15c204aa333c8da70))

# [100.8.0](https://github.com/dhis2/route-manager-app/compare/v100.7.1...v100.8.0) (2026-04-15)


### Features

* **DHIS2-20707:** allow test route to support text data ([#39](https://github.com/dhis2/route-manager-app/issues/39)) ([d6ab884](https://github.com/dhis2/route-manager-app/commit/d6ab884a7596daa031dbe0fc1ec0346545aebd97))

## [100.7.1](https://github.com/dhis2/route-manager-app/compare/v100.7.0...v100.7.1) (2026-02-18)


### Bug Fixes

* force hide error toast 10 seconds ([#38](https://github.com/dhis2/route-manager-app/issues/38)) ([a90f1c4](https://github.com/dhis2/route-manager-app/commit/a90f1c41627f9eeb59ed352aabbc4a944fc21e86))

# [100.7.0](https://github.com/dhis2/route-manager-app/compare/v100.6.0...v100.7.0) (2026-02-16)


### Features

* **DHIS2-20757:** improve authenticatin field display with properly formatted auth details ([#37](https://github.com/dhis2/route-manager-app/issues/37)) ([446c783](https://github.com/dhis2/route-manager-app/commit/446c783e462dba8718a6acb6d7e3f6c261371653))

# [100.6.0](https://github.com/dhis2/route-manager-app/compare/v100.5.0...v100.6.0) (2026-01-13)


### Features

* **new-route:** more help text for name and code ([#36](https://github.com/dhis2/route-manager-app/issues/36)) ([6f55179](https://github.com/dhis2/route-manager-app/commit/6f55179a5e2bb913842419870d471e213ac8aabb))

# [100.5.0](https://github.com/dhis2/route-manager-app/compare/v100.4.3...v100.5.0) (2025-11-28)


### Features

* oauth2 support ([#33](https://github.com/dhis2/route-manager-app/issues/33)) ([bdb775d](https://github.com/dhis2/route-manager-app/commit/bdb775dcc414d9b20ecfd3f00a8206aac9a0cbb4))

## [100.4.3](https://github.com/dhis2/route-manager-app/compare/v100.4.2...v100.4.3) (2025-11-27)


### Bug Fixes

* route url validation (allow localhost and IPs) ([#32](https://github.com/dhis2/route-manager-app/issues/32)) ([689c3ce](https://github.com/dhis2/route-manager-app/commit/689c3ce6f66420672265947073b829ad2e723dd1))

## [100.4.2](https://github.com/dhis2/route-manager-app/compare/v100.4.1...v100.4.2) (2025-06-02)


### Bug Fixes

* do not show permission error when user has ALL authority ([b47f0ef](https://github.com/dhis2/route-manager-app/commit/b47f0efadd902a621c676e60619da4332e972bda))

## [100.4.1](https://github.com/dhis2/route-manager-app/compare/v100.4.0...v100.4.1) (2025-04-03)


### Bug Fixes

* use HashRouter to fix loading issue in DHIS instances ([66176e3](https://github.com/dhis2/route-manager-app/commit/66176e30620fe4051b5e46a7611780f973af7429))

# [100.4.0](https://github.com/dhis2/route-manager-app/compare/v100.3.4...v100.4.0) (2025-03-25)


### Features

* allow defining custom static headers for routes ([1fd5237](https://github.com/dhis2/route-manager-app/commit/1fd5237e20c6a6a224617d1e8c6e9523dec9c76a))

## [100.3.4](https://github.com/dhis2/route-manager-app/compare/v100.3.3...v100.3.4) (2025-02-13)


### Bug Fixes

* display warning when the user does not have permissions ([54b6f24](https://github.com/dhis2/route-manager-app/commit/54b6f24d5e6886524381edf1f681215d3c8a4ec0))

## [100.3.3](https://github.com/dhis2/route-manager-app/compare/v100.3.2...v100.3.3) (2025-02-12)


### Bug Fixes

* **BETA-211:** add label to Enable route switch ([0b647b0](https://github.com/dhis2/route-manager-app/commit/0b647b0ce3ec319d2cfc54e20297d3766d8bf386))
* **BETA-215:** add Cancel button to Edit route modal ([3b174f1](https://github.com/dhis2/route-manager-app/commit/3b174f1972211e6470e87e928c9c032423712e70))
* **BETA-217:** disable Test button when route is disabled ([8cb2a24](https://github.com/dhis2/route-manager-app/commit/8cb2a2479d7fc9809779e45ff31c548ce81a8445))
* **BETA-218:** fix hover style for last cell in routes table ([9e48913](https://github.com/dhis2/route-manager-app/commit/9e48913cd7fd93847a9cdb9eb22833c61de21500))
* **BETA-220:** make sure buttons do not break on smaller screens ([9cd4cd2](https://github.com/dhis2/route-manager-app/commit/9cd4cd2bba668b41c1847d1d4c99469082ba4b6f))
* **BETA-244:** mask credential fields ([2c6e6b7](https://github.com/dhis2/route-manager-app/commit/2c6e6b78a275cdac79214d7bb4edb3ed3f7c18f9))

## [100.3.2](https://github.com/dhis2/route-manager-app/compare/v100.3.1...v100.3.2) (2025-02-11)


### Bug Fixes

* **app-platform:** upgrade platform tools to use vite and react 18 ([#20](https://github.com/dhis2/route-manager-app/issues/20)) ([0ca4a14](https://github.com/dhis2/route-manager-app/commit/0ca4a144cecbefaa3da3154abd334544c8c0ced3))

## [100.3.1](https://github.com/dhis2/route-manager-app/compare/v100.3.0...v100.3.1) (2025-01-16)


### Bug Fixes

* add app icon ([#18](https://github.com/dhis2/route-manager-app/issues/18)) ([7324a60](https://github.com/dhis2/route-manager-app/commit/7324a6044715bce629ece1ce0edc07c8c8b8cb7a))

# [100.3.0](https://github.com/dhis2/route-manager-app/compare/v100.2.0...v100.3.0) (2024-11-11)


### Features

* add query params field for GET request routes ([49afe00](https://github.com/dhis2/route-manager-app/commit/49afe00896690754beb9723c7b3532a11aa076c8))

# [100.2.0](https://github.com/dhis2/route-manager-app/compare/v100.1.0...v100.2.0) (2024-10-21)


### Bug Fixes

* add delete confirmation alert ([6814f49](https://github.com/dhis2/route-manager-app/commit/6814f49a06b8133e2f254f6d3894add56c5d97f1))
* bug with auth config when creating rather than editing route ([04a63f0](https://github.com/dhis2/route-manager-app/commit/04a63f07bcfe938fc8db4064b8658920b5948f0b))
* show authorities in a MultiSelect rather than an input text field ([097dad9](https://github.com/dhis2/route-manager-app/commit/097dad96d8759cf86809dcfe3072f72e00fb9367))


### Features

* enable/disable routes ([41cdc0f](https://github.com/dhis2/route-manager-app/commit/41cdc0ff47b119331b1681e804c7da9fc547ddfb))

# [100.1.0](https://github.com/dhis2/route-manager-app/compare/v100.0.2...v100.1.0) (2024-10-09)


### Features

* support configuring authentication and authorities ([#11](https://github.com/dhis2/route-manager-app/issues/11)) ([4038d3a](https://github.com/dhis2/route-manager-app/commit/4038d3a52d1953eadedb70ab8b13a0af45409251))

## [100.0.2](https://github.com/dhis2/route-manager-app/compare/v100.0.1...v100.0.2) (2024-09-30)


### Bug Fixes

* **apphub:** update app id ([b982e6b](https://github.com/dhis2/route-manager-app/commit/b982e6b334e140c13828e5eeeb0c0307e6a2197a))

## [100.0.1](https://github.com/dhis2/route-manager-app/compare/v100.0.0...v100.0.1) (2024-09-30)


### Bug Fixes

* force a release to apphub ([65396bf](https://github.com/dhis2/route-manager-app/commit/65396bf5caf3ac28f1fb297216811613706504ed))

# [100.0.0](https://github.com/dhis2/route-manager-app/compare/v99.9.9...v100.0.0) (2024-09-28)


### Bug Fixes

* update d2.config ([#8](https://github.com/dhis2/route-manager-app/issues/8)) ([3a82e21](https://github.com/dhis2/route-manager-app/commit/3a82e218c4e7fdce4e68c8ced3d44dd083888fd7))


### BREAKING CHANGES

* publish v100 to apphub
