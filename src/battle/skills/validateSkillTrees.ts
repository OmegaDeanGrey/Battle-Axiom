import { SkillTreeRegistry } from "./SkillTreeRegistry"
import { AbilityRegistry } from "../abilities/abilityRegistry"
import type { SkillNodeTemplate } from "../models/skillNode"

export type SkillTreeValidationIssue = {
  heroClass: string
  nodeId?: string
  message: string
}

export function validateSkillTreeDefinitions(
  registry: Record<string, SkillNodeTemplate[]> = SkillTreeRegistry
): SkillTreeValidationIssue[] {
  const issues: SkillTreeValidationIssue[] = []

  for (const [heroClass, nodes] of Object.entries(registry)) {
    const seen = new Set<string>()

    for (const node of nodes) {
      if (!node.id) {
        issues.push({ heroClass, message: "Node missing id" })
        continue
      }
      if (seen.has(node.id)) {
        issues.push({ heroClass, nodeId: node.id, message: "Duplicate node id" })
      }
      seen.add(node.id)

      if (node.minLevel < 1 || node.minLevel > 99 || !Number.isFinite(node.minLevel)) {
        issues.push({ heroClass, nodeId: node.id, message: "Invalid minLevel" })
      }
      if (node.cost < 0 || !Number.isFinite(node.cost)) {
        issues.push({ heroClass, nodeId: node.id, message: "Invalid cost" })
      }
      if (node.maxRank < 1 || !Number.isFinite(node.maxRank)) {
        issues.push({ heroClass, nodeId: node.id, message: "Invalid maxRank" })
      }

      const category = node.category ?? (node.cost === 0 && node.minLevel <= 1 && node.effect.type === "ability" ? "starter" : node.effect.type === "ability" ? "active" : "passive")
      const implemented = (node.implementationStatus ?? "implemented") === "implemented"
      const abilityId = node.effect.type === "ability" ? node.effect.abilityId : undefined
      if (implemented && node.effect.type === "ability" && abilityId && !AbilityRegistry[abilityId]) {
        issues.push({ heroClass, nodeId: node.id, message: `Missing ability reference: ${abilityId}` })
      }
      if (implemented && category === "active" && node.effect.type !== "ability") {
        issues.push({ heroClass, nodeId: node.id, message: "Active node must reference an ability effect" })
      }
    }

    const ids = new Set(nodes.map(n => n.id))
    for (const node of nodes) {
      for (const req of node.requires ?? []) {
        if (!ids.has(req)) {
          issues.push({ heroClass, nodeId: node.id, message: `Missing prerequisite reference: ${req}` })
        }
      }
    }

    // cycle detection
    const reqMap = new Map(nodes.map(n => [n.id, n.requires ?? []]))
    const visiting = new Set<string>()
    const visited = new Set<string>()
    const stack: string[] = []
    function dfs(id: string): boolean {
      if (visited.has(id)) return false
      if (visiting.has(id)) {
        const cycleStart = stack.indexOf(id)
        const cycle = [...stack.slice(cycleStart), id]
        issues.push({ heroClass, nodeId: id, message: `Circular prerequisite: ${cycle.join(" -> ")}` })
        return true
      }
      visiting.add(id)
      stack.push(id)
      for (const dep of reqMap.get(id) ?? []) {
        if (ids.has(dep)) dfs(dep)
      }
      stack.pop()
      visiting.delete(id)
      visited.add(id)
      return false
    }
    for (const node of nodes) dfs(node.id)
  }

  return issues
}

export function assertValidSkillTreeDefinitions(
  registry: Record<string, SkillNodeTemplate[]> = SkillTreeRegistry
): void {
  const issues = validateSkillTreeDefinitions(registry)
  if (issues.length > 0) {
    const msg = issues.slice(0, 20).map(i => `[${i.heroClass}${i.nodeId ? `:${i.nodeId}` : ""}] ${i.message}`).join("\n")
    throw new Error(`Skill tree validation failed:\n${msg}`)
  }
}
