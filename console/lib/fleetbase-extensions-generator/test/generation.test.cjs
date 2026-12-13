'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const generator = require('../index');

const engines = [
    { name: '@test/z-engine', version: '1.0.0', fleetbase: { route: 'z' } },
    { name: '@test/a-engine', version: '1.0.0', fleetbase: { route: 'a' } },
    { name: '@test/root-engine', version: '1.0.0', fleetbase: { mount: 'root', route: 'root' } },
];

function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'extension-generator-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(path.join(root, 'app'));
    fs.writeFileSync(path.join(root, 'router.map.js'), "Router.map(function () { this.route('console', function () {}); this.route('catch', { path: '/*' }); });\n");
    for (const engine of engines) {
        const addon = path.join(root, 'node_modules', engine.name, 'addon');
        fs.mkdirSync(addon, { recursive: true });
        fs.writeFileSync(path.join(addon, 'extension.js'), 'export default function () {};\n');
    }
    const instance = { ...generator, project: { root }, getExtensions: async () => engines };
    return { root, instance };
}

const files = ['app/router.js', 'app/extensions/a.js', 'app/extensions/z.js', 'app/extensions/root.js', 'app/extensions/index.js', 'public/extensions.json'];

test('generation is independent of discovery order and root mounts precede the catch route', async (t) => {
    const { root, instance } = fixture(t);
    await instance.generateExtensionFiles();
    const before = files.map((name) => fs.readFileSync(path.join(root, name), 'utf8'));
    instance.getExtensions = async () => [...engines].reverse();
    await instance.generateExtensionFiles();
    assert.deepEqual(files.map((name) => fs.readFileSync(path.join(root, name), 'utf8')), before);
    const router = before[0];
    assert.ok(router.indexOf('@test/root-engine') < router.indexOf("'catch'"));
    assert.ok(router.indexOf('@test/a-engine') < router.indexOf('@test/z-engine'));
    assert.doesNotMatch(router, /[ \t]+$/m);
});

test('unchanged generation does not rewrite files and removed engines leave no stale generated shim', async (t) => {
    const { root, instance } = fixture(t);
    await instance.generateExtensionFiles();
    const stamp = new Date('2020-01-01T00:00:00Z');
    for (const name of files) fs.utimesSync(path.join(root, name), stamp, stamp);
    await instance.generateExtensionFiles();
    for (const name of files) assert.equal(fs.statSync(path.join(root, name)).mtimeMs, stamp.getTime(), name);
    instance.getExtensions = async () => engines.filter((engine) => engine.name !== '@test/z-engine');
    await instance.generateExtensionFiles();
    assert.equal(fs.existsSync(path.join(root, 'app/extensions/z.js')), false);
    assert.doesNotMatch(fs.readFileSync(path.join(root, 'app/router.js'), 'utf8'), /@test\/z-engine/);
    assert.doesNotMatch(fs.readFileSync(path.join(root, 'app/extensions/index.js'), 'utf8'), /@test\/z-engine/);
});

test('zero installed engines retain the empty loader and do not delete unowned files', async (t) => {
    const { root, instance } = fixture(t);
    await instance.generateExtensionFiles();
    const manual = path.join(root, 'app/extensions/manual.js');
    fs.writeFileSync(manual, 'export default 1;\n');
    instance.getExtensions = async () => [];
    await instance.generateExtensionFiles();
    assert.equal(fs.readFileSync(manual, 'utf8'), 'export default 1;\n');
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, 'public/extensions.json'), 'utf8')), []);
    assert.ok(fs.existsSync(path.join(root, 'app/extensions/index.js')));
    for (const name of ['a.js', 'z.js', 'root.js']) {
        assert.equal(fs.existsSync(path.join(root, 'app/extensions', name)), false);
    }
});
