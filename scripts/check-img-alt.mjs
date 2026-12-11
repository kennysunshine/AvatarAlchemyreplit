#!/usr/bin/env node
// Fails the build if any image has no alt attribute.
//
//   node scripts/check-img-alt.mjs          -> checks the source (runs before `next build`)
//   node scripts/check-img-alt.mjs --html   -> checks the built pages in .next (runs after `next build`)
//
// alt="" is allowed: it is how a decorative image is marked, so screen readers skip it.
// What is not allowed is leaving alt out altogether.
//
// Source check covers:
//   - <img> and <Image> (next/image) in every .tsx / .jsx file under src/
//   - Markdown images in src/content/ (blog posts): ![alt](src) must have alt text,
//     and any raw <img> tag in the Markdown must have an alt attribute.

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const IMAGE_TAGS = new Set(["img", "Image"]);

function walk(dir, exts, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full, exts, out);
        else if (exts.some((e) => entry.name.endsWith(e))) out.push(full);
    }
    return out;
}

const rel = (f) => path.relative(ROOT, f);

function checkJsx(file) {
    const text = fs.readFileSync(file, "utf8");
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const problems = [];

    const visit = (node) => {
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
            const tag = node.tagName.getText(sf);
            if (IMAGE_TAGS.has(tag)) {
                const props = node.attributes.properties;
                const hasAlt = props.some((p) => ts.isJsxAttribute(p) && p.name.getText(sf) === "alt");
                if (!hasAlt) {
                    const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
                    const spread = props.some((p) => ts.isJsxSpreadAttribute(p));
                    problems.push(
                        `${rel(file)}:${line + 1}  <${tag}> has no alt attribute` +
                            (spread ? " (it uses {...spread}: write alt out explicitly so it can be checked)" : "")
                    );
                }
            }
        }
        ts.forEachChild(node, visit);
    };
    visit(sf);
    return problems;
}

function lineOf(text, index) {
    return text.slice(0, index).split("\n").length;
}

function checkMarkdown(file) {
    const text = fs.readFileSync(file, "utf8");
    const problems = [];
    // ![alt](src) - Markdown images in posts are content, so they need real alt text.
    for (const m of text.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)) {
        if (!m[1].trim()) problems.push(`${rel(file)}:${lineOf(text, m.index)}  Markdown image ${m[2]} has no alt text: write it as ![what the image shows](${m[2]})`);
    }
    for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
        if (!/\balt\s*=/i.test(m[0])) problems.push(`${rel(file)}:${lineOf(text, m.index)}  <img> has no alt attribute`);
    }
    return problems;
}

function checkHtml(file) {
    const text = fs.readFileSync(file, "utf8");
    const problems = [];
    for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
        if (!/\salt\s*=/i.test(m[0])) {
            const src = (m[0].match(/\ssrc="([^"]*)"/i) || [])[1] || "unknown src";
            problems.push(`${rel(file)}  <img src="${src}"> has no alt attribute`);
        }
    }
    return problems;
}

let problems = [];
let scanned = 0;

if (process.argv.includes("--html")) {
    const files = walk(path.join(ROOT, ".next", "server", "app"), [".html"]);
    if (files.length === 0) {
        console.error("check-img-alt: no built pages found in .next/server/app. Run `next build` first.");
        process.exit(1);
    }
    for (const f of files) problems.push(...checkHtml(f));
    scanned = files.length;
} else {
    const jsx = walk(path.join(ROOT, "src"), [".tsx", ".jsx"]);
    const md = walk(path.join(ROOT, "src", "content"), [".md", ".mdx"]);
    for (const f of jsx) problems.push(...checkJsx(f));
    for (const f of md) problems.push(...checkMarkdown(f));
    scanned = jsx.length + md.length;
}

if (problems.length) {
    console.error(`\nImage alt text check FAILED: ${problems.length} image(s) without alt text.\n`);
    for (const p of problems) console.error("  " + p);
    console.error(
        "\nGive each one a short description of what it shows (under 125 characters)," +
            '\nor alt="" if it is purely decorative (background, divider, icon next to text that says the same).\n'
    );
    process.exit(1);
}
console.log(`Image alt text check passed (${scanned} files).`);
