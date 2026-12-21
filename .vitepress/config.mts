import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

// TekStacks Help, served as plain files: Cloud's build goes to public/help, Community's to .vitepress/dist.

// The path Help is served under: /help/, as in an install and on tekstacks.com, unless HELP_BASE names another, such as
// / for docs.tekstacks.org.
const base = process.env.HELP_BASE ?? '/help/'
if (!/^\/(.+\/)?$/.test(base)) throw new Error('HELP_BASE must start and end with /')

const root = join(__dirname, '..')

// Run through help.mjs (npm run docs:build), which assembles the edition's pages beside docs-site and builds there.
if (!process.env.HELP_EDITION) throw new Error('Build TekStacks Help with npm run docs:build or docs:build:self-hosting.')

// The Self-hosting section is for Community installs. The Cloud build, the default, leaves it out so nothing
// reaches tekstacks.com/help. HELP_SELF_HOSTING=1 (npm run docs:build:self-hosting) includes it.
const selfHosting = process.env.HELP_EDITION === 'community'

// Where each edition's help points. Cloud's is served at tekstacks.com/help. Community's is built into every install,
// whose address the build cannot know, so it names no address at all: no canonical or share image. Its one nav link is
// the Changelog, when the build has one.
const addresses = selfHosting
    ? { site: null, nav: existsSync(join(root, 'changelog', 'index.md')) ? [{ text: 'Changelog', link: '/changelog/' }] : [], footer: 'TekStacks Community, licensed under the GNU Affero General Public License' }
    : {
        site: 'https://tekstacks.com',
        nav: [
            { text: 'tekstacks.com', link: 'https://tekstacks.com/' },
            { text: 'Sign in', link: 'https://app.tekstacks.com/login' },
        ],
        footer: 'Lithium Holdings, LLC dba TekStacks',
    }

// The stacks in order, then the company's own pages. Community leads with installing.
const core: [string, string][] = [
    ...(selfHosting ? [['self-hosting', 'Self-hosting'] as [string, string]] : []),
    ['getting-started', 'Getting started'],
    ['assets', 'Assets'],
    ['documentation', 'Documentation'],
    // The Infrastructure stack; the folder keeps its name so every page URL still works.
    ['network', 'Infrastructure'],
    ['software', 'Software and renewals'],
    ['vault', 'Vault'],
    ['people', 'People and access'],
    // Plan, billing, settings and the activity log.
    ['company', 'Your company'],
    // For package developers, not customers: kept last, after every customer section.
    ['developers', 'Developers'],
]

// Each overlay section goes after the section its sections.json names, which may be another overlay's.
const sections = [...core]
const waiting = JSON.parse(process.env.HELP_SECTIONS ?? '[]') as [string, string, string][]
while (waiting.length) {
    const next = waiting.findIndex(([, , after]) => sections.some(([dir]) => dir === after))
    if (next === -1) throw new Error(`The help sections ${waiting.map(([dir]) => dir).join(', ')} follow no section.`)
    const [[dir, text, after]] = waiting.splice(next, 1)
    sections.splice(sections.findIndex(([d]) => d === after) + 1, 0, [dir, text])
}

const titleOf = (file: string): string => {
    const match = readFileSync(file, 'utf8').match(/^---[\s\S]*?\ntitle:\s*["']?(.+?)["']?\s*\n[\s\S]*?---/)
    return match ? match[1] : file.split('/').pop()!.replace(/\.md$/, '').replace(/-/g, ' ')
}

// Sections whose pages are grouped in a set order: each group's pages, as paths from the docs root. A page that is
// not built yet is left out, and so is a group with none of its pages built.
const grouped: Record<string, [string, string[]][]> = {
    'self-hosting': [
        ['Install', ['self-hosting/choose-your-setup', 'self-hosting/docker-compose', 'self-hosting/bare-metal',
            'self-hosting/unattended-install', 'self-hosting/start-from-an-export']],
        ['Configure', ['self-hosting/https', 'self-hosting/mail', 'self-hosting/oidc-sign-in',
            'self-hosting/sharing-a-server', 'self-hosting/lite-profile',
            'self-hosting/device-library']],
        ['Run it', ['self-hosting/running-tekstacks', 'self-hosting/updating', 'self-hosting/backup-and-restore',
            'self-hosting/commands', 'self-hosting/help-offline']],
        ['Recover', ['self-hosting/recovery', 'self-hosting/troubleshooting']],
        ['Move', ['self-hosting/moving-to-another-server', 'getting-started/data-export']],
    ],
}

const page = (path: string) => ({ text: titleOf(join(root, `${path}.md`)), link: `/${path}` })

// A grouped section's groups, refusing a page in its folder that no group names.
const groupsOf = (dir: string) => {
    const named = grouped[dir].flatMap(([, pages]) => pages)
    const loose = readdirSync(join(root, dir))
        .filter((f) => f.endsWith('.md') && f !== 'index.md' && !named.includes(`${dir}/${f.replace(/\.md$/, '')}`))
    if (loose.length) throw new Error(`Add ${loose.join(', ')} to a group of the ${dir} section in the sidebar.`)

    return grouped[dir]
        .map(([text, pages]) => ({ text, collapsed: false, items: pages.filter((p) => existsSync(join(root, `${p}.md`))).map(page) }))
        .filter((group) => group.items.length)
}

// Each folder's pages, its index first, sorted by title, so a new page needs no config change; a grouped section's
// pages by group instead.
const sidebar = sections
    .filter(([dir]) => existsSync(join(root, dir)))
    .map(([dir, text]) => ({
        text,
        collapsed: false,
        items: grouped[dir] ? groupsOf(dir) : readdirSync(join(root, dir))
            .filter((f) => f.endsWith('.md') && f !== 'index.md')
            .map((f) => page(`${dir}/${f.replace(/\.md$/, '')}`))
            .sort((a, b) => a.text.localeCompare(b.text)),
        link: existsSync(join(root, dir, 'index.md')) ? `/${dir}/` : undefined,
    }))

// Each guide's own description for search results and link previews: its frontmatter description, or else its opening
// paragraph, plain text, cut at a word near 155 characters.
const describe = (markdown: string): string | null => {
    const body = markdown.replace(/^---[\s\S]*?---\s*/, '')
    const paragraph = body.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^[#>|<!`-]/.test(p))
    if (!paragraph) return null
    const text = paragraph.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim()
    if (text.length <= 160) return text
    const cut = text.slice(0, 155)
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '...'
}

export default defineConfig({
    title: 'TekStacks Help',
    description: selfHosting
        ? 'How to use TekStacks: equipment, documentation, infrastructure, software and people.'
        : 'How to use TekStacks: equipment, documentation, infrastructure, software, people and Microsoft Entra ID.',
    lang: 'en-US',
    base,
    outDir: process.env.HELP_OUT_DIR,
    // One page at a time, so the build is reproducible. The local search plugin indexes pages through pMap with this
    // concurrency, and each page awaits a file read before entering MiniSearch, which numbers documents in insertion
    // order; at the default of 64 the order followed read completion, the serialized index changed every build and its
    // hash rippled into every page. bin/check-help-build proves two builds match.
    buildConcurrency: 1,
    // Left out, the Self-hosting pages get no page, sidebar entry or search result in the Cloud build.
    srcExclude: selfHosting ? [] : ['self-hosting/**'],
    cleanUrls: false,
    lastUpdated: false,
    appearance: 'dark',
    vite: {
        plugins: [{
            // A social link with an icon VitePress lacks fetches it from Iconify. The site has no social links, so the
            // address is dead code; it is taken out so the build names no third party host (LocalAssetsTest).
            name: 'no-iconify',
            enforce: 'pre',
            transform(code: string, id: string) {
                return id.includes('VPSocialLink.vue') ? code.replace('https://api.iconify.design/simple-icons/', '') : null
            },
        }, {
            // Community installs serve no marketing site, so their help keeps VitePress's own Inter for headings too.
            name: 'cloud-styles',
            enforce: 'pre',
            transform(code: string, id: string) {
                return selfHosting && id.endsWith('/theme/custom.css') ? code.replace(/\/\* cloud \*\/[\s\S]*?\/\* \/cloud \*\/\n/g, '') : null
            },
        }],
    },
    head: [
        ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/logo.svg' }],
    ],
    transformPageData(pageData) {
        if (!pageData.frontmatter.description && pageData.relativePath) {
            const description = describe(readFileSync(join(root, pageData.relativePath), 'utf8'))
            if (description) pageData.description = description
        }
    },
    // Link previews and the canonical address, as on tekstacks.com's own pages.
    transformHead({ pageData, title, description }) {
        const shared = [
            ['meta', { property: 'og:type', content: 'article' }],
            ['meta', { property: 'og:site_name', content: 'TekStacks' }],
            ['meta', { property: 'og:title', content: title }],
            ['meta', { property: 'og:description', content: description }],
        ]
        if (!addresses.site) {
            return [...shared, ['meta', { name: 'twitter:card', content: 'summary' }],
                ['meta', { name: 'twitter:title', content: title }],
                ['meta', { name: 'twitter:description', content: description }]]
        }
        const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
        const url = `${addresses.site}${base}${path}`
        const image = `${addresses.site}/marketing/og.png`
        return [
            ['link', { rel: 'canonical', href: url }],
            ...shared,
            ['meta', { property: 'og:url', content: url }],
            ['meta', { property: 'og:image', content: image }],
            ['meta', { property: 'og:image:width', content: '1200' }],
            ['meta', { property: 'og:image:height', content: '630' }],
            ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
            ['meta', { name: 'twitter:title', content: title }],
            ['meta', { name: 'twitter:description', content: description }],
            ['meta', { name: 'twitter:image', content: image }],
        ]
    },
    themeConfig: {
        logo: { src: '/images/logo.svg', alt: 'TekStacks' },
        siteTitle: 'TekStacks Help',
        nav: addresses.nav,
        sidebar,
        search: { provider: 'local' },
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous', next: 'Next' },
        footer: { message: addresses.footer },
    },
})
