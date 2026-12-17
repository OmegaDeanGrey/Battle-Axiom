import { useState } from "react"
import { useGame } from "../context/GameContext"
import {
  describeItemEffects,
  ItemRegistry,
  isItemId
} from "../data/ItemRegistry"
import {
  fieldTargetReasonText,
  getFieldTargetEligibility,
  isFieldUsableItem
} from "../items/fieldItemUse"
import {
  RelicRegistry,
  isRelicId
} from "../data/RelicRegistry"
import {
  KeyItemRegistry,
  isKeyItemId
} from "../data/KeyItemRegistry"
import PartySynergyPanel from "./PartySynergyPanel"
import SkillTreeScreen from "./SkillTreeScreen"
import RelationshipPanel from "./RelationshipPanel"
import {
  getSynergyBonuses
} from "../../battle/synergy/getSynergyBonuses"
import "./PartyScreenModal.css"

type Props = {
  onClose: () => void
}

type View =
  | "overview"
  | "synergy"
  | "relationships"

export default function PartyScreenModal({
  onClose
}: Props) {

  const {
    party,
    recruitedHeroes,
    gold,
    inventory,
    useFieldItem: consumeFieldItem
  } = useGame()

  const [
    selectedHeroId,
    setSelectedHeroId
  ] = useState<string | null>(null)

  const [
    selectedRelationshipHeroId,
    setSelectedRelationshipHeroId
  ] = useState<string | null>(null)

  const [view, setView] =
    useState<View>("overview")

  const [
    activeItemId,
    setActiveItemId
  ] = useState<string | null>(null)

  const [
    selectedTargetId,
    setSelectedTargetId
  ] = useState<string | null>(null)

  const [itemFeedback, setItemFeedback] =
    useState<{
      text: string
      ok: boolean
    } | null>(null)

  const [itemUsePending, setItemUsePending] =
    useState(false)

  const inventoryEntries =
    Object.entries(inventory) as [
      string,
      number
    ][]

  const itemEntries = inventoryEntries.filter(
    ([itemId]) => isItemId(itemId)
  )

  const relicEntries = inventoryEntries.filter(
    ([itemId]) => isRelicId(itemId)
  )

  const keyItemEntries = inventoryEntries.filter(
    ([itemId]) => isKeyItemId(itemId)
  )

  const selectedHero =
    party.find(
      hero =>
        hero.id === selectedHeroId
    ) ?? null

  const selectedRelationshipHero =
    party.find(
      hero =>
        hero.id ===
        selectedRelationshipHeroId
    ) ?? null

  const synergyBonuses =
    getSynergyBonuses(party)

  const activeItem =
    activeItemId &&
    isFieldUsableItem(activeItemId)
      ? ItemRegistry[activeItemId]
      : null

  function closeItemDialog() {
    setActiveItemId(null)
    setSelectedTargetId(null)
    setItemFeedback(null)
    setItemUsePending(false)
  }

  function confirmFieldItemUse() {
    if (
      !activeItemId ||
      !selectedTargetId ||
      itemUsePending
    ) {
      return
    }

    setItemUsePending(true)

    const outcome =
      consumeFieldItem(
        activeItemId,
        selectedTargetId
      )

    setItemUsePending(false)
    setItemFeedback({
      text: outcome.message,
      ok: outcome.ok
    })

    if (outcome.ok) {
      setSelectedTargetId(null)
    }
  }

  return (
    <>
      <div
        className="modal-overlay"
        onClick={onClose}
      >
        <div
          className="party-screen-modal"
        onClick={event =>
          event.stopPropagation()
        }
      >
        <button
          className="party-screen-close"
          onClick={onClose}
        >
          X
        </button>

        <h1>Party Organization</h1>

        <div className="party-screen-gold">
          Gold: {gold}g
        </div>

        <div className="party-screen-tabs">
          <button
            className={
              "party-modal-buttons" +
              (view === "overview"
                ? " is-active"
                : "")
            }
            onClick={() =>
              setView("overview")
            }
          >
            Party
          </button>
          <button
            className={
              "party-modal-buttons" +
              (view === "synergy"
                ? " is-active"
                : "")
            }
            onClick={() =>
              setView("synergy")
            }
          >
            Synergy
          </button>
          <button
            className={
              "party-modal-buttons" +
              (view === "relationships"
                ? " is-active"
                : "")
            }
            onClick={() =>
              setView("relationships")
            }
          >
            Relationships
          </button>
        </div>

        {view === "overview" && (
          <>
            <section className="party-screen-section">
              <h2>Heroes</h2>
              {party.length === 0 ? (
                <p className="party-screen-empty">
                  No heroes chosen yet.
                </p>
              ) : (
                <div className="party-screen-heroes">
                  {party.map(hero => (
                    <div
                      key={hero.id}
                      className="party-screen-hero"
                    >
                      <button
                        type="button"
                        className="party-screen-hero-main"
                        onClick={() =>
                          setSelectedHeroId(
                            hero.id
                          )
                        }
                      >
                        <div
                          className="party-screen-portrait"
                          style={{
                            backgroundImage:
                              `url(${hero.portrait})`
                          }}
                        />
                        <div className="party-screen-hero-info">
                          <div className="party-screen-hero-name">
                            {hero.name}
                          </div>
                          <div className="party-screen-hero-class">
                            {hero.heroClass} · Lv{" "}
                            {hero.level} · EXP: {hero.xp}
                          </div>
                          <div className="party-screen-hero-stats">
                            HP {hero.hp}/{hero.maxHp} ·
                            ATK {hero.attack} · DEF{" "}
                            {hero.defense}
                          </div>
                          <div className="party-screen-hero-cta">
                            Skills › ·{" "}
                            {hero.skillPoints} SP
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        className="party-screen-hero-bonds"
                        onClick={() =>
                          setSelectedRelationshipHeroId(
                            hero.id
                          )
                        }
                      >
                        Bonds ›
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="party-screen-section">
              <div className="party-screen-inventory-columns">
                <div className="party-screen-inventory-column">
                  <h2>Items</h2>
                  {itemEntries.length === 0 ? (
                    <p className="party-screen-empty">
                      No items.
                    </p>
                  ) : (
                    <div className="party-screen-items">
                      {itemEntries.map(([itemId, quantity]) => {
                        const item = ItemRegistry[
                          itemId as keyof typeof ItemRegistry
                        ]

                        if (!item) return null

                        return (
                          <div
                            key={itemId}
                            className="party-screen-item"
                          >
                            {"image" in item && item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="party-screen-item-image"
                              />
                            )}
                            <div className="party-screen-item-info">
                              <div className="party-screen-item-name">
                                {item.name}
                              </div>
                              <div className="party-screen-item-desc">
                                {item.description}
                              </div>
                              {isItemId(itemId) && (
                                <div className="party-screen-item-effect">
                                  Effect: {describeItemEffects(itemId)}
                                </div>
                              )}
                            </div>
                            <div className="party-screen-item-qty">
                              x{quantity}
                            </div>
                            {isFieldUsableItem(itemId) && (
                              <button
                                type="button"
                                className="party-screen-item-use"
                                onClick={() => {
                                  setActiveItemId(itemId)
                                  setSelectedTargetId(null)
                                  setItemFeedback(null)
                                }}
                              >
                                Use
                              </button>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="party-screen-inventory-column">
                  <h2>Relics</h2>
                  {relicEntries.length === 0 ? (
                    <p className="party-screen-empty">
                      No relics.
                    </p>
                  ) : (
                    <div className="party-screen-items">
                      {relicEntries.map(([itemId, quantity]) => {
                        const item = RelicRegistry[
                          itemId as keyof typeof RelicRegistry
                        ]

                        if (!item) return null

                        return (
                          <div
                            key={itemId}
                            className="party-screen-item"
                          >
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="party-screen-item-image"
                              />
                            )}
                            <div className="party-screen-item-info">
                              <div className="party-screen-item-name">
                                {item.name}
                              </div>
                              <div className="party-screen-item-desc">
                                {item.description}
                              </div>
                            </div>
                            <div className="party-screen-item-qty">
                              x{quantity}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="party-screen-inventory-column">
                  <h2>Key Items</h2>
                  {keyItemEntries.length === 0 ? (
                    <p className="party-screen-empty">
                      No key items.
                    </p>
                  ) : (
                    <div className="party-screen-items">
                      {keyItemEntries.map(([itemId, quantity]) => {
                        const item = KeyItemRegistry[
                          itemId as keyof typeof KeyItemRegistry
                        ]

                        if (!item) return null

                        return (
                          <div
                            key={itemId}
                            className="party-screen-item"
                          >
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="party-screen-item-image"
                              />
                            )}
                            <div className="party-screen-item-info">
                              <div className="party-screen-item-name">
                                {item.name}
                              </div>
                              <div className="party-screen-item-desc">
                                {item.description}
                              </div>
                            </div>
                            <div className="party-screen-item-qty">
                              x{quantity}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {view === "synergy" && (
          <section className="party-screen-section">
            <h2>Synergy Bonuses</h2>
            {Object.keys(synergyBonuses).length ===
            0 ? (
              <p className="party-screen-empty">
                No synergy bonuses are active.
              </p>
            ) : (
              <div className="party-bonus-list">
                {Object.entries(
                  synergyBonuses
                ).map(([type, value]) => (
                  <div
                    key={type}
                    className="party-bonus-chip"
                  >
                    {type}: +{value}
                  </div>
                ))}
              </div>
            )}
            <PartySynergyPanel party={party} />
          </section>
        )}

        {view === "relationships" && (
          <section className="party-screen-section">
            <h2>Relationships</h2>
            {recruitedHeroes.length < 2 ? (
              <p className="party-screen-empty">
                Relationships develop as heroes adventure
                together. Recruit at least two heroes to
                begin building bonds.
              </p>
            ) : (
              <div className="party-relationships-tab">
                {recruitedHeroes.map(hero => (
                  <RelationshipPanel
                    key={hero.id}
                    hero={hero}
                    embedded
                  />
                ))}
              </div>
            )}
          </section>
        )}

        </div>
      </div>

      {activeItem && (
        <div
          className="party-item-overlay"
          onClick={closeItemDialog}
        >
          <div
            className="party-item-modal"
            onClick={event =>
              event.stopPropagation()
            }
          >
            <button
              className="party-screen-close"
              onClick={closeItemDialog}
            >
              ×
            </button>

            <div className="party-item-eyebrow">
              Field Item
            </div>

            <h2>{activeItem.name}</h2>

            <div className="party-item-summary">
              {activeItem.image && (
                <img
                  className="party-item-image"
                  src={activeItem.image}
                  alt={activeItem.name}
                />
              )}
              <div className="party-item-summary-text">
                <div className="party-screen-item-desc">
                  {activeItem.description}
                </div>
                <div className="party-item-meta">
                  Effect: {describeItemEffects(activeItem.id)}
                </div>
                <div className="party-item-meta">
                  Owned: x
                  {inventory[
                    activeItem.id
                  ] ?? 0}
                </div>
              </div>
            </div>

            <h3 className="party-item-subheading">
              Choose a hero
            </h3>

            {party.length === 0 ? (
              <p className="party-screen-empty">
                No heroes in the active party.
              </p>
            ) : (
              <div className="party-item-targets">
                {party.map(hero => {
                  const eligibility =
                    getFieldTargetEligibility(
                      hero,
                      activeItem.id
                    )

                  return (
                    <button
                      key={hero.id}
                      type="button"
                      className={
                        "party-item-target" +
                        (
                          selectedTargetId ===
                          hero.id
                            ? " is-selected"
                            : ""
                        )
                      }
                      disabled={
                        !eligibility.eligible
                      }
                      onClick={() => {
                        setSelectedTargetId(
                          hero.id
                        )
                        setItemFeedback(null)
                      }}
                    >
                      <div
                        className="party-screen-portrait"
                        style={{
                          backgroundImage:
                            `url(${hero.portrait})`
                        }}
                      />
                      <div>
                        <div className="party-screen-hero-name">
                          {hero.name}
                        </div>
                        <div className="party-item-target-hp">
                          HP {hero.hp}/
                          {hero.maxHp}
                        </div>
                        <div className="party-item-target-status">
                          {eligibility.eligible
                            ? "Eligible"
                            : fieldTargetReasonText(
                                eligibility.reason
                              )}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}

            <div className="party-item-actions">
              <button
                type="button"
                className="party-item-cancel"
                onClick={closeItemDialog}
              >
                Cancel
              </button>
              <button
                type="button"
                className="party-item-confirm"
                disabled={
                  !selectedTargetId ||
                  itemUsePending
                }
                onClick={
                  confirmFieldItemUse
                }
              >
                {itemUsePending
                  ? "Using..."
                  : "Confirm Use"}
              </button>
            </div>

            {itemFeedback && (
              <p
                className={
                  "party-item-feedback " +
                  (
                    itemFeedback.ok
                      ? "is-success"
                      : "is-error"
                  )
                }
              >
                {itemFeedback.text}
              </p>
            )}
          </div>
        </div>
      )}

      {selectedHero && (
        <SkillTreeScreen
          hero={selectedHero}
          heroes={party}
          onSelectHero={setSelectedHeroId}
          onClose={() =>
            setSelectedHeroId(null)
          }
        />
      )}

      {selectedRelationshipHero && (
        <RelationshipPanel
          hero={selectedRelationshipHero}
          onClose={() =>
            setSelectedRelationshipHeroId(
              null
            )
          }
        />
      )}
    </>
  )
}
