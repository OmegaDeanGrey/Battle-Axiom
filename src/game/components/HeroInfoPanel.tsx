import type { Unit } from "../../battle/models/unit"

import {
  getTagEffects
}
from "../../battle/tagEffects/getTagEffects"


type Props = {
  hero: Unit | null

  onAddToParty: () => void

  partyFull: boolean
}


export default function HeroInfoPanel({
  hero,
  onAddToParty,
  partyFull
}: Props){


  if (!hero) {
    return null
  }

  const tagEffects =
  getTagEffects(hero)

  return (

    <div className="hero-info-panel">
      <div
        className="hero-info-panel-bg"
        style={{ backgroundImage: `url(${hero.portrait})` }}
        aria-hidden="true"
      />
      <div className="hero-info-panel-content">

      <h2>
        {hero.name}
      </h2>


      {/* <img

        src={hero.portrait}
        width={60}
        height={70}
        id="heroportrait"
      /> */}
    {/* <div>
        Class: {hero.heroClass}
    </div> */}
    <div className="hero-description">

  {hero.description}

    </div>
    <div className="hero-stats-grid">
      <div className="hero-stat"><span className="hero-stat-label">HP</span><span>{hero.hp}/{hero.maxHp}</span></div>
      <div className="hero-stat"><span className="hero-stat-label">AP</span><span>{hero.ap}/{hero.maxAp}</span></div>
      <div className="hero-stat"><span className="hero-stat-label">Attack</span><span>{hero.attack}</span></div>
      <div className="hero-stat"><span className="hero-stat-label">Defense</span><span>{hero.defense}</span></div>
      <div className="hero-stat"><span className="hero-stat-label">Speed</span><span>{hero.speed}</span></div>
      <div className="hero-stat"><span className="hero-stat-label">Tags</span><span>{hero.tags.join(", ")}</span></div>
    </div>
      <h3 className="hero-traits-heading">
  Traits
</h3>


{
  tagEffects.length === 0 && (

    <p>
      No special traits
    </p>

  )
}



{
  tagEffects.map(effect => (

    <div
      key={effect.tag}
    >

      <strong>
        {effect.name}
      </strong>

      <p>
        {effect.description}
      </p>

    </div>

  ))
}

{
  !partyFull && (

    <button
      onClick={onAddToParty}
      id="ATPheropanel"
    >
      Add To Party
    </button>

  )
}
      </div>
    </div>

  )

}