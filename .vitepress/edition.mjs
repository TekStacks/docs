// In core pages, text between <!-- cloud --> and <!-- /cloud --> is Cloud's only, and text between <!-- community -->
// and <!-- /community --> is Community's only. A marker on a line of its own takes its whole line with it, so a Cloud
// page reads exactly as it was written. Markers do not nest.
const LINES = /^<!-- (cloud|community) -->\n([\s\S]*?)^<!-- \/\1 -->\n/gm
const SPAN = /<!-- (cloud|community) -->([\s\S]*?)<!-- \/\1 -->/g

/** @param {'cloud'|'community'} edition */
export const forEdition = (markdown, edition) => {
    const resolve = (_, which, text) => (which === edition ? text : '')
    const out = markdown.replace(LINES, resolve).replace(SPAN, resolve)
    if (/<!-- \/?(cloud|community) -->/.test(out)) throw new Error('an edition marker has no partner')
    return out
}
