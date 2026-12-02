/**
 * Build orchestrator — builds all three site bundles sequentially,
 * then prerenders the subdomain sites.
 *
 * Build order: portfolio → reading → prerender reading → projects → prerender projects
 *
 * Halts on first failure and reports which steps were skipped.
 * Exit code: 0 if all succeed, 1 if any step fails.
 *
 * Usage: tsx scripts/build-all.ts
 */

import { execSync } from 'child_process'

interface StepConfig {
  name: string
  command: string
}

// Fixed build order: portfolio, reading bundle, reading prerender, projects bundle, projects prerender
const steps: StepConfig[] = [
  { name: 'portfolio', command: 'vite build --config vite.config.portfolio.ts' },
  { name: 'reading', command: 'vite build --config vite.config.read.ts' },
  { name: 'prerender-reading', command: 'tsx scripts/prerender.ts reading' },
  { name: 'projects', command: 'vite build --config vite.config.projects.ts' },
  { name: 'prerender-projects', command: 'tsx scripts/prerender.ts projects' },
]

function buildAll(): void {
  const total = steps.length

  for (let i = 0; i < total; i++) {
    const step = steps[i]
    console.log(`\n[${i + 1}/${total}] ${step.name}...`)

    try {
      execSync(step.command, { stdio: 'inherit' })
      console.log(`✓ ${step.name} completed successfully`)
    } catch {
      const skipped = steps.slice(i + 1).map(s => s.name)
      console.error(`\n✗ Failed: ${step.name}.${skipped.length > 0 ? ` Skipped: ${skipped.join(', ')}` : ''}`)
      process.exit(1)
    }
  }

  console.log(`\n✓ All ${total} steps completed successfully`)
}

buildAll()
