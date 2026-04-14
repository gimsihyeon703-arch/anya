'use strict';

const registry = require('./plugins.json');

/**
 * Returns all registered plugins.
 * @returns {Array} plugin definitions
 */
function list() {
  return registry.plugins;
}

/**
 * Returns plugins filtered by category.
 * @param {string} category - 'productivity' | 'development' | 'deployment' | 'automation'
 * @returns {Array}
 */
function byCategory(category) {
  return registry.plugins.filter(p => p.category === category);
}

/**
 * Returns a single plugin by name, or undefined if not found.
 * @param {string} name
 * @returns {Object|undefined}
 */
function get(name) {
  return registry.plugins.find(p => p.name === name);
}

/**
 * Returns registry metadata (name, version).
 * @returns {{ name: string, version: string }}
 */
function meta() {
  return { name: registry.name, version: registry.version };
}

module.exports = { list, byCategory, get, meta };

// CLI usage: node index.js list
if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === 'list') {
    const plugins = list();
    console.log(`agentsys v${registry.version} — ${plugins.length} plugins\n`);
    const categories = [...new Set(plugins.map(p => p.category))].sort();
    for (const cat of categories) {
      console.log(`  [${cat}]`);
      for (const p of byCategory(cat)) {
        console.log(`    ${p.name.padEnd(20)} v${p.version}  ${p.description.slice(0, 70)}...`);
      }
      console.log('');
    }
  } else {
    console.log('Usage: node index.js list');
  }
}
