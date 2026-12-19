import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse, compileScript, compileTemplate } from '@vue/compiler-sfc';

const root = 'app';
const files = process.argv.slice(2);
const candidates = files.length ? files : readdirSync(root, { recursive: true }).filter(name => name.endsWith('.vue')).map(name => join(root, name));
for (const filename of candidates) {
  const { descriptor, errors } = parse(readFileSync(filename, 'utf8'), { filename });
  assert.deepEqual(errors, [], filename);
  assert.equal(descriptor.scriptSetup?.lang, 'ts', relative(root, filename));
  const script = descriptor.scriptSetup ? compileScript(descriptor, { id: filename }) : null;
  if (descriptor.template) {
    // Sayfa geçişi tek kök öğe ister. v-else dalları aynı köke aittir.
    if (relative(root, filename).startsWith('pages' + sep)) {
      const roots = descriptor.template.ast.children.filter(node => node.type === 1
        && !node.props.some(prop => prop.type === 7 && ['else', 'else-if'].includes(prop.name)));
      assert.equal(roots.length, 1, relative(root, filename) + ' tek kök öğe içermeli');
    }
    const result = compileTemplate({
      id: filename, filename, source: descriptor.template.content,
      compilerOptions: { bindingMetadata: script?.bindings, expressionPlugins: ['typescript'] }
    });
    assert.deepEqual(result.errors, [], filename);
  }
}
console.log(`${candidates.length} Vue bileşeni derlendi.`);
