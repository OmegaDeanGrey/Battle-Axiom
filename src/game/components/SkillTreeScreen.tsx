import { useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react"
import { useGame } from "../context/GameContext"
import type { Unit } from "../../battle/models/unit"
import type { SkillNode } from "../../battle/models/skillNode"
import { getSkillNodeCategory, isSkillNodeImplemented } from "../../battle/models/skillNode"
import {
  describeSkillEffect,
  getNodeAbilityId,
  getNodeApCost,
  getSkillAvailability
} from "../../battle/skills/skillTreeHelpers"
import { unlockSkill } from "../../battle/progression/unlockSkill"
import { AbilityRegistry } from "../../battle/abilities/abilityRegistry"
import "./SkillTreeScreen.css"

type Props = {
  hero: Unit
  heroes?: Unit[]
  onSelectHero?: (heroId: string) => void
  onClose: () => void
}

type ViewState = { x: number; y: number; scale: number }

const NODE_W = 210
const NODE_H = 86

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function nodeCenter(node: SkillNode) {
  const x = node.position?.x ?? 0
  const y = node.position?.y ?? 0
  return { x: x + NODE_W / 2, y: y + NODE_H / 2 }
}

function categoryLabel(cat: string) {
  switch (cat) {
    case "starter": return "Starter"
    case "active": return "Active"
    case "passive": return "Passive"
    case "enhancement": return "Enhancement"
    case "evolution": return "Evolution"
    case "placeholder": return "Placeholder"
    default: return cat
  }
}

export default function SkillTreeScreen({
  hero,
  heroes,
  onSelectHero,
  onClose
}: Props) {
  const { updateHero } = useGame()
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [view, setView] = useState<ViewState>({ x: 40, y: 40, scale: 1 })
  const dragRef = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null)
  const canvasRef = useRef<HTMLDivElement | null>(null)

  const nodes = hero.skillTree
  const nodesById = useMemo(() => new Map(nodes.map(n => [n.id, n])), [nodes])

  const bounds = useMemo(() => {
    if (nodes.length === 0) return { minX: 0, minY: 0, maxX: 800, maxY: 600, width: 800, height: 600 }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (const n of nodes) {
      const x = n.position?.x ?? 0
      const y = n.position?.y ?? 0
      minX = Math.min(minX, x); minY = Math.min(minY, y)
      maxX = Math.max(maxX, x + NODE_W); maxY = Math.max(maxY, y + NODE_H)
    }
    const pad = 120
    minX -= pad; minY -= pad; maxX += pad; maxY += pad
    return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY }
  }, [nodes])

  function fitToView() {
    const el = canvasRef.current
    if (!el) { setView({ x: 40, y: 40, scale: 1 }); return }
    const w = el.clientWidth
    const h = el.clientHeight
    const scale = clamp(Math.min(w / bounds.width, h / bounds.height, 1), 0.2, 1.2)
    const x = (w - bounds.width * scale) / 2 - bounds.minX * scale
    const y = (h - bounds.height * scale) / 2 - bounds.minY * scale
    setView({ x, y, scale })
  }

  function resetView() { setView({ x: 40, y: 40, scale: 1 }) }

  useEffect(() => {
    // fit when hero changes
    const t = setTimeout(fitToView, 0)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hero.id, nodes.length])

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return
      e.preventDefault()

      const rect = el.getBoundingClientRect()
      if (rect.width === 0 && rect.height === 0) return

      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const factor = e.deltaY < 0 ? 1.1 : 0.9

      setView(v => {
        const nextScale = clamp(v.scale * factor, 0.2, 2.2)
        if (nextScale === v.scale) return v
        const worldX = (mx - v.x) / v.scale
        const worldY = (my - v.y) / v.scale
        return {
          scale: nextScale,
          x: mx - worldX * nextScale,
          y: my - worldY * nextScale
        }
      })
    }

    el.addEventListener("wheel", handleWheel, { passive: false })
    return () => {
      el.removeEventListener("wheel", handleWheel)
    }
  }, [])

  function onMouseDown(e: ReactMouseEvent) {
    if (e.button !== 0) return
    if ((e.target as HTMLElement).closest(".skill-node")) return
    dragRef.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false }
  }
  function onMouseMove(e: ReactMouseEvent) {
    const d = dragRef.current
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return
    d.moved = true
    setView(v => ({ ...v, x: d.vx + dx, y: d.vy + dy }))
  }
  function onMouseUp() { dragRef.current = null }

  const selectedNode = selectedNodeId ? nodesById.get(selectedNodeId) ?? null : null
  const selectedAvailability = selectedNode ? getSkillAvailability(hero, selectedNode) : null

  function learnSelected() {
    if (!selectedNode) return
    updateHero(hero.id, heroCopy => {
      unlockSkill(heroCopy, selectedNode.id)
      return heroCopy
    })
  }

  const heroIndex = heroes ? heroes.findIndex(h => h.id === hero.id) : -1
  function nav(delta: number) {
    if (!heroes || heroes.length === 0 || !onSelectHero) return
    const idx = heroIndex < 0 ? 0 : heroIndex
    const next = (idx + delta + heroes.length) % heroes.length
    onSelectHero(heroes[next].id)
  }

  const edges = useMemo(() => {
    const out: Array<{ from: SkillNode; to: SkillNode; learned: boolean; available: boolean }> = []
    for (const node of nodes) {
      for (const reqId of node.requires ?? []) {
        const from = nodesById.get(reqId)
        if (!from) continue
        out.push({
          from,
          to: node,
          learned: from.rank > 0 && node.rank > 0,
          available: from.rank > 0 && node.rank === 0
        })
      }
    }
    return out
  }, [nodes, nodesById])

  return (
    <div className="skill-tree-page" onClick={onClose}>
      <div className="skill-tree-shell" onClick={e => e.stopPropagation()}>
        <div className="skill-tree-topbar">
          <div className="skill-tree-topbar-left">
            <button className="skill-tree-btn" onClick={onClose}>← Back</button>
            <div className="skill-tree-hero-nav">
              <button className="skill-tree-btn" onClick={() => nav(-1)} disabled={!heroes || heroes.length < 2}>◀</button>
              <div className="skill-tree-hero-id">
                <div className="skill-tree-portrait" style={{ backgroundImage: `url(${hero.portrait})` }} />
                <div>
                  <div className="skill-tree-hero-name">{hero.name}</div>
                  <div className="skill-tree-hero-meta">{hero.heroClass} · Level {hero.level}</div>
                </div>
              </div>
              <button className="skill-tree-btn" onClick={() => nav(1)} disabled={!heroes || heroes.length < 2}>▶</button>
            </div>
          </div>
          <div className="skill-tree-topbar-right">
            <div className="skill-tree-sp">Skill Points: <strong>{hero.skillPoints}</strong></div>
            <div className="skill-tree-controls">
              <button className="skill-tree-btn" onClick={() => setView(v => ({ ...v, scale: clamp(v.scale * 1.15, 0.2, 2.2) }))}>+</button>
              <button className="skill-tree-btn" onClick={() => setView(v => ({ ...v, scale: clamp(v.scale / 1.15, 0.2, 2.2) }))}>−</button>
              <button className="skill-tree-btn" onClick={resetView}>Reset</button>
              <button className="skill-tree-btn" onClick={fitToView}>Fit</button>
            </div>
          </div>
        </div>

        <div className="skill-tree-legend">
          <span className="legend-item"><i className="legend-swatch is-learned" />Learned</span>
          <span className="legend-item"><i className="legend-swatch is-available" />Available</span>
          <span className="legend-item"><i className="legend-swatch is-locked" />Locked</span>
          <span className="legend-item"><i className="legend-swatch is-evolution" />Evolution</span>
          <span className="legend-item"><i className="legend-swatch is-placeholder" />Unimplemented</span>
          <span className="legend-note">Drag to pan · Mouse wheel to zoom · Click a node for details</span>
        </div>

        <div
          className="skill-tree-canvas"
          ref={canvasRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          <div
            className="skill-tree-world"
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          >
            <svg
              className="skill-tree-edges"
              width={bounds.width}
              height={bounds.height}
              style={{ left: bounds.minX, top: bounds.minY }}
            >
              {edges.map((e, idx) => {
                const a = nodeCenter(e.from)
                const b = nodeCenter(e.to)
                return (
                  <line
                    key={idx}
                    x1={a.x - bounds.minX}
                    y1={a.y - bounds.minY}
                    x2={b.x - bounds.minX}
                    y2={b.y - bounds.minY}
                    className={
                      "skill-edge" +
                      (e.learned ? " is-learned" : e.available ? " is-available" : "")
                    }
                  />
                )
              })}
            </svg>

            {nodes.map(node => {
              const availability = getSkillAvailability(hero, node)
              const category = getSkillNodeCategory(node)
              const implemented = isSkillNodeImplemented(node)
              const stateClass = availability.learned
                ? "is-learned"
                : category === "evolution"
                  ? "is-evolution"
                  : !implemented
                    ? "is-placeholder"
                    : availability.available
                      ? "is-available"
                      : "is-locked"
              return (
                <button
                  key={node.id}
                  className={`skill-node ${stateClass} ${selectedNodeId === node.id ? "is-selected" : ""}`}
                  style={{ left: node.position?.x ?? 0, top: node.position?.y ?? 0, width: NODE_W, height: NODE_H }}
                  onClick={() => setSelectedNodeId(node.id)}
                  title={node.name}
                >
                  <div className="skill-node-top">
                    <span className="skill-node-cat">{categoryLabel(category)}</span>
                    <span className="skill-node-rank">{node.rank}/{node.maxRank}</span>
                  </div>
                  <div className="skill-node-name">{node.name}</div>
                  <div className="skill-node-meta">Lv {node.minLevel} · {node.cost} SP</div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {selectedNode && selectedAvailability && (
        <div className="skill-detail-overlay" onClick={() => setSelectedNodeId(null)}>
          <div className="skill-detail-modal" onClick={e => e.stopPropagation()}>
            <button className="skill-detail-close" onClick={() => setSelectedNodeId(null)}>X</button>
            <div className="skill-detail-header">
              <div
                className="skill-detail-image"
                style={{ backgroundImage: `url(${selectedNode.imagePath || "/skills/placeholder.svg"}), url(/skills/placeholder.svg)` }}
              />
              <div>
                <div className="skill-detail-category">{categoryLabel(getSkillNodeCategory(selectedNode))}</div>
                <h2>{selectedNode.name}</h2>
                <div className="skill-detail-status">
                  {selectedAvailability.learned ? "Learned" : selectedAvailability.available ? "Available" : "Locked"}
                  {!isSkillNodeImplemented(selectedNode) ? " · Unimplemented placeholder" : ""}
                </div>
              </div>
            </div>

            <p className="skill-detail-desc">{selectedNode.description}</p>
            <div className="skill-detail-block">
              <div className="skill-detail-label">Effect</div>
              <div>{describeSkillEffect(selectedNode)}</div>
            </div>

            <div className="skill-detail-grid">
              <div><span className="skill-detail-label">Required Level</span><div>{selectedNode.minLevel}</div></div>
              <div><span className="skill-detail-label">Skill Point Cost</span><div>{selectedNode.cost}</div></div>
              <div><span className="skill-detail-label">AP Cost</span><div>{getNodeApCost(selectedNode) ?? (selectedNode.effect.type === "ability" ? "—" : "N/A")}</div></div>
              <div><span className="skill-detail-label">Rank</span><div>{selectedNode.rank} / {selectedNode.maxRank}</div></div>
            </div>

            <div className="skill-detail-block">
              <div className="skill-detail-label">Prerequisites</div>
              {selectedNode.requires && selectedNode.requires.length > 0 ? (
                <ul className="skill-detail-prereqs">
                  {selectedNode.requires.map(reqId => {
                    const req = nodesById.get(reqId)
                    const met = (req?.rank ?? 0) > 0
                    return <li key={reqId} className={met ? "is-met" : "is-unmet"}>{req?.name ?? reqId}{met ? " (learned)" : " (not learned)"}</li>
                  })}
                </ul>
              ) : <div>None</div>}
            </div>

            {selectedNode.effect.type === "ability" && (
              <div className="skill-detail-block">
                <div className="skill-detail-label">Ability Reference</div>
                <div>{getNodeAbilityId(selectedNode)}{AbilityRegistry[getNodeAbilityId(selectedNode) ?? ""] ? "" : " (not registered)"}</div>
              </div>
            )}

            {selectedAvailability.unmet.length > 0 && !selectedAvailability.learned && (
              <div className="skill-detail-block skill-detail-unmet">
                <div className="skill-detail-label">Why locked</div>
                <ul>{selectedAvailability.unmet.map((r, i) => <li key={i}>{r}</li>)}</ul>
              </div>
            )}

            <div className="skill-detail-actions">
              <button className="skill-tree-btn" onClick={() => setSelectedNodeId(null)}>Close</button>
              <button
                className="skill-tree-btn is-primary"
                disabled={!selectedAvailability.available}
                onClick={learnSelected}
              >
                {selectedAvailability.learned ? "Learned" : selectedAvailability.available ? `Learn (${selectedNode.cost} SP)` : "Unavailable"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
