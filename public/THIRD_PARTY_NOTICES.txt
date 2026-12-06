# Third-party notices

Wishpuff ships, or runs on its server, the following third-party software and
fonts. Wishpuff's own code is in this repository; everything below keeps its
own licence.

## three.js 0.187.0 (MIT)

Bundled into every scene page's JavaScript.

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## gokayfem/glsl-studies (MIT)

`src/scene/flames.ts` adapts the look of the soot-flame study
(`volumes/lib/14_soot_flame.glsl`): its edge-brightened shell profile and its
blackbody colour ramp, rewritten as a 2D billboard shader. No helper listed in
glsl-studies' own THIRD_PARTY_NOTICES.md (the Hoskins hash, the ACES fits, the
Quilez distance functions) was copied; the soot-flame study's entry in its
credit.md lists none. The dandelion's fibre lighting in
`src/scene/dandelion-scene.ts` follows the method of its milkweed-seed study
but is written from the cited papers, not from its code; it is listed in
CREDITS.md. Licence checked with `gh api repos/gokayfem/glsl-studies --jq
.license` on 5 December 2026 (MIT).

```text
MIT License

Copyright (c) 2026 Gökay Aydoğan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## satori 0.64.3 and @resvg/resvg-wasm 2.6.2 (MPL-2.0)

Used unmodified, on the server only, by `/api/og` to draw link-preview images.
Their source is available at https://github.com/vercel/satori and
https://github.com/yisibl/resvg-js, under the Mozilla Public License 2.0
(https://mozilla.org/MPL/2.0/). Wishpuff's own files are not covered by the
MPL.

## harfbuzzjs 0.10.0 (MIT), a dependency of satori

```text
Apache license for Zephyr libc implementations (zephyr-string.c),
emmalloc.cpp (from emscripten project) and MIT for rest of the project

Copyright (c) 2019 Ebrahim Byagowi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Fonts (SIL Open Font License 1.1)

Self-hosted from `/fonts`, subset to Latin. Full licence texts ship at
`/fonts/licenses/`.

- Bricolage Grotesque: Copyright 2022 The Bricolage Grotesque Project Authors
  (https://github.com/ateliertriay/bricolage).
- Atkinson Hyperlegible Next: Copyright 2020-2024 The Atkinson Hyperlegible
  Next Project Authors (https://github.com/googlefonts/atkinson-hyperlegible-next).
- Sacramento: Copyright (c) 2012, Brian J. Bonislawsky DBA Astigmatic (AOETI),
  with Reserved Font Name 'Sacramento'.
