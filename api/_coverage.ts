// Code points the preview font (public/og/og-display.ttf, Bricolage Grotesque
// instanced at weight 700 from the site's Latin subset) can draw, as inclusive
// ranges. A name with anything outside them is left off the preview image
// rather than drawn as empty boxes. Regenerate when the font changes.
export const DISPLAY_COVERAGE: readonly (readonly [number, number])[] = [[32,126],[160,163],[165,172],[174,263],[266,275],[278,283],[286,291],[294,299],[302,307],[310,311],[313,318],[321,328],[330,333],[336,347],[350,353],[356,357],[360,382],[710,710],[730,730],[732,732],[8192,8203],[8211,8212],[8214,8214],[8216,8218],[8220,8222],[8224,8226],[8230,8230],[8239,8240],[8242,8243],[8249,8250],[8260,8260],[8308,8308],[8364,8364],[8482,8482],[8592,8595],[8722,8722]];
