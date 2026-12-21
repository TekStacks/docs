// The Changelog page, made from the TekStacks CHANGELOG.md at each build so it never drifts from it.

// Angle brackets outside code spans are written as entities, so an entry that mentions a tag shows it as text.
const escapeHtml = (text) => text
    .split(/(`+[^`]*`+)/)
    .map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;').replace(/>/g, '&gt;')))
    .join('')

/**
 * Builds the page from the changelog's text: every release, newest first as the changelog lists them, with its own
 * sections. The Unreleased section is left out, since nothing in it has shipped.
 *
 * @param {string} changelog  the text of CHANGELOG.md
 * @returns {string} the page's Markdown
 */
export const changelogPage = (changelog) => {
    const releases = changelog
        .split(/^(?=## )/m)
        .slice(1)
        .filter((section) => !/^## +Unreleased\s*$/im.test(section.split('\n')[0]))
        .map((section) => escapeHtml(section.trim()))

    return [
        '---',
        'title: Changelog',
        'description: What changed in each release of TekStacks, newest first.',
        '---',
        '',
        '# Changelog',
        '',
        'What changed in each release of TekStacks, newest first.',
        '',
        '<div v-pre>',
        '',
        releases.length ? releases.join('\n\n') : 'No release has been published yet.',
        '',
        '</div>',
        '',
    ].join('\n')
}
