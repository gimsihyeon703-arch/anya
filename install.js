#!/usr/bin/env node
'use strict';

/**
 * agentsys plugin installer
 *
 * Installs all plugins from plugins.json into the Claude Code skills directory
 * (~/.claude/skills/<plugin-name>) by cloning each plugin's git repository.
 *
 * Usage:
 *   node install.js [--filter <category>] [--dry-run]
 *
 * Options:
 *   --filter <category>   Only install plugins of the given category
 *   --dry-run             Print what would be installed without doing it
 *   --list                List available plugins and exit
 */

const { execSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { list, byCategory, meta } = require('./index');

const SKILLS_DIR = path.join(os.homedir(), '.claude', 'skills');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = { filter: null, dryRun: false, listOnly: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--filter' && args[i + 1]) opts.filter = args[++i];
    else if (args[i] === '--dry-run') opts.dryRun = true;
    else if (args[i] === '--list') opts.listOnly = true;
  }
  return opts;
}

function ensureSkillsDir(dryRun) {
  if (!dryRun && !fs.existsSync(SKILLS_DIR)) {
    fs.mkdirSync(SKILLS_DIR, { recursive: true });
  }
}

function installPlugin(plugin, dryRun) {
  const dest = path.join(SKILLS_DIR, plugin.name);
  const exists = fs.existsSync(dest);

  if (dryRun) {
    const action = exists ? 'update' : 'install';
    console.log(`  [dry-run] would ${action}: ${plugin.name} → ${dest}`);
    return;
  }

  try {
    if (exists) {
      console.log(`  updating  ${plugin.name} ...`);
      execSync('git pull --ff-only', { cwd: dest, stdio: 'pipe' });
    } else {
      console.log(`  installing ${plugin.name} ...`);
      execSync(`git clone --depth 1 ${plugin.source.url} ${dest}`, { stdio: 'pipe' });
    }
    console.log(`  ✓ ${plugin.name} v${plugin.version}`);
  } catch (err) {
    console.error(`  ✗ ${plugin.name}: ${err.message}`);
  }
}

function main() {
  const opts = parseArgs();
  const info = meta();
  console.log(`\nagentsys v${info.version} — plugin installer\n`);

  const plugins = opts.filter ? byCategory(opts.filter) : list();

  if (opts.listOnly) {
    for (const p of plugins) {
      console.log(`  ${p.name.padEnd(20)} [${p.category}]  ${p.description.slice(0, 60)}...`);
    }
    console.log(`\n${plugins.length} plugin(s)`);
    return;
  }

  if (plugins.length === 0) {
    console.error(`No plugins found${opts.filter ? ` for category "${opts.filter}"` : ''}.`);
    process.exit(1);
  }

  console.log(`Installing ${plugins.length} plugin(s) to ${SKILLS_DIR}\n`);
  ensureSkillsDir(opts.dryRun);

  for (const plugin of plugins) {
    installPlugin(plugin, opts.dryRun);
  }

  console.log('\nDone.');
}

main();
