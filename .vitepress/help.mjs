// Builds or serves TekStacks Help for one edition: node <docs>/.vitepress/help.mjs build|dev [vitepress options], run
// from the folder whose node_modules holds VitePress: the app's root, the website's, or the docs' own.
//
// Cloud, the default, is the docs plus every packages/*/docs-site overlay in that folder. Community
// (HELP_SELF_HOSTING=1) is the docs alone, and core pages keep only their own edition's text (edition.mjs).
// Community also gets a Changelog page made from the TekStacks CHANGELOG.md that HELP_CHANGELOG names (changelog.mjs).
//
// The edition's sources are copied into a folder in the one run from, and VitePress runs there. Page and theme
// component hashes come from paths relative to the build's root, VitePress's own in node_modules among them, so the
// staging folder stays one level below node_modules wherever the docs are checked out.
import { spawn } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, watch, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { changelogPage } from './changelog.mjs'
import { forEdition } from './edition.mjs'

const docsSite = join(dirname(fileURLToPath(import.meta.url)), '..')
const repo = process.cwd()
const community = process.env.HELP_SELF_HOSTING === '1'
const edition = community ? 'community' : 'cloud'
const staging = join(repo, `.help-${edition}`)
const [command, ...options] = process.argv.slice(2)
// Community's build goes to .vitepress/dist unless HELP_DIST names another folder.
const dist = process.env.HELP_DIST ? resolve(process.env.HELP_DIST) : join(docsSite, '.vitepress', 'dist')

// The docs repository's own files, and what installing or building in it leaves there, are not pages.
const notPages = new Set(['.git', '.gitignore', 'node_modules', 'package.json', 'package-lock.json', 'AGENTS.md', 'CLAUDE.md',
    'README.md', '.help-cloud', '.help-community', '.nvmrc', 'bin'])
const isPage = (path) => !notPages.has(path.split(/[\\/]/)[0])

if (!['build', 'dev'].includes(command)) {
    console.error('usage: node docs-site/.vitepress/help.mjs build|dev [vitepress options]')
    process.exit(2)
}

const overlays = community
    ? []
    : (existsSync(join(repo, 'packages')) ? readdirSync(join(repo, 'packages')).sort() : [])
        .map((name) => join(repo, 'packages', name, 'docs-site'))
        .filter((dir) => existsSync(dir))

const stage = (source, target) => {
    if (source.endsWith('.md')) {
        try {
            writeFileSync(target, forEdition(readFileSync(source, 'utf8'), edition))
        } catch (error) {
            throw new Error(`${relative(repo, source)}: ${error.message}`)
        }
    } else {
        cpSync(source, target)
    }
}

const copy = (from, to, overlay) => {
    mkdirSync(to, { recursive: true })
    for (const name of readdirSync(from)) {
        const source = join(from, name)
        const target = join(to, name)
        if (from === join(docsSite, '.vitepress') && (name === 'cache' || name.startsWith('dist'))) continue
        if (from === docsSite && !isPage(name)) continue
        if (name === 'sections.json' && overlay && from === overlay) continue
        if (statSync(source).isDirectory()) {
            copy(source, target, overlay)
        } else if (overlay && existsSync(target)) {
            throw new Error(`${relative(repo, source)} would replace a core page: an overlay only adds pages`)
        } else {
            stage(source, target)
        }
    }
}

rmSync(staging, { recursive: true, force: true })
copy(docsSite, staging, null)
for (const overlay of overlays) copy(overlay, staging, overlay)
if (community && process.env.HELP_CHANGELOG) {
    mkdirSync(join(staging, 'changelog'), { recursive: true })
    writeFileSync(join(staging, 'changelog', 'index.md'), changelogPage(readFileSync(resolve(process.env.HELP_CHANGELOG), 'utf8')))
}

// An overlay's sections.json places its sidebar sections: [folder, sidebar text, the folder it follows].
const sections = overlays.flatMap((overlay) => {
    const file = join(overlay, 'sections.json')
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []
})

if (command === 'dev') {
    for (const root of [docsSite, ...overlays]) {
        watch(root, { recursive: true }, (_, name) => {
            const source = name && join(root, name)
            if (source && !name.startsWith('.vitepress/cache') && (root !== docsSite || isPage(name)) && existsSync(source)
                && statSync(source).isFile()) {
                stage(source, join(staging, name))
            }
        })
    }
}

const vitepress = spawn('npx', ['vitepress', command, staging, ...options], {
    stdio: 'inherit',
    env: {
        ...process.env,
        HELP_EDITION: edition,
        HELP_SECTIONS: JSON.stringify(sections),
        HELP_OUT_DIR: relative(staging, community ? dist : join(repo, 'public', 'help')),
    },
})
vitepress.on('exit', (code) => {
    if (command === 'build') rmSync(staging, { recursive: true, force: true })
    process.exit(code ?? 1)
})
