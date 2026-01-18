/**
 * A minimal reference to another PokeAPI resource.
 */
export type PokeAPINamedAPIResource = {
  /** The name of the referenced resource. */
  name: string
  /** The URL of the referenced resource. */
  url: string
}

/**
 * Whether this is a hidden ability.
 * The slot this ability occupies in this Pokémon species.
 * The ability the Pokémon may have.
 */
export type PokeAPIAbility = {
  /** Whether this is a hidden ability. */
  is_hidden: boolean
  /** The slot this ability occupies in this Pokémon species. */
  slot: number
  /** The ability the Pokémon may have. */
  ability: PokeAPINamedAPIResource
}

/**
 * The order the Pokémon's types are listed in.
 * The type the referenced Pokémon has.
 */
export type PokeAPIPokemonType = {
  /** The order the Pokémon's types are listed in. */
  slot: number
  /** The type the referenced Pokémon has. */
  type: PokeAPINamedAPIResource
}

/**
 * The order the Pokémon's types are listed in.
 * The type the referenced Form has.
 */
export type PokeAPIPokemonFormType = {
  /** The order the Pokémon's types are listed in. */
  slot: number
  /** The type the referenced Form has. */
  type: PokeAPINamedAPIResource
}

/**
 * The last generation in which the referenced Pokémon had the listed types.
 * The types the referenced Pokémon had up to and including the listed generation.
 */
export type PokeAPIPokemonTypePast = {
  /** The last generation in which the referenced Pokémon had the listed types. */
  generation: PokeAPINamedAPIResource
  /** The types the referenced Pokémon had up to and including the listed generation. */
  types: PokeAPIPokemonType[]
}

/**
 * The last generation in which the referenced Pokémon had the listed abilities.
 * The abilities the referenced Pokémon had up to and including the listed generation. If null, the slot was previously empty.
 */
export type PokeAPIPokemonAbilityPast = {
  /** The last generation in which the referenced Pokémon had the listed abilities. */
  generation: PokeAPINamedAPIResource
  /**
   * The abilities the referenced Pokémon had up to and including the listed generation.
   * If null, the slot was previously empty.
   */
  abilities: PokeAPIAbility[]
}

/**
 * The version in which the item is held.
 * How often the item is held.
 */
export type PokeAPIPokemonHeldItemVersion = {
  /** The version in which the item is held. */
  version: PokeAPINamedAPIResource
  /** How often the item is held. */
  rarity: number
}

/**
 * The item the referenced Pokémon holds.
 * The details of the different versions in which the item is held.
 */
export type PokeAPIPokemonHeldItem = {
  /** The item the referenced Pokémon holds. */
  item: PokeAPINamedAPIResource
  /** The details of the different versions in which the item is held. */
  version_details: PokeAPIPokemonHeldItemVersion[]
}

/**
 * The method by which the move is learned.
 * The version group in which the move is learned.
 * The minimum level to learn the move.
 * Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.
 */
export type PokeAPIPokemonMoveVersion = {
  /** The method by which the move is learned. */
  move_learn_method: PokeAPINamedAPIResource
  /** The version group in which the move is learned. */
  version_group: PokeAPINamedAPIResource
  /** The minimum level to learn the move. */
  level_learned_at: number
  /**
   * Order by which the pokemon will learn the move.
   * A newly learnt move will replace the move with lowest order.
   */
  order: number
}

/**
 * The move the Pokémon can learn.
 * The details of the version in which the Pokémon can learn the move.
 */
export type PokeAPIPokemonMove = {
  /** The move the Pokémon can learn. */
  move: PokeAPINamedAPIResource
  /** The details of the version in which the Pokémon can learn the move. */
  version_group_details: PokeAPIPokemonMoveVersion[]
}

/**
 * The stat the Pokémon has.
 * The effort points (EV) the Pokémon has in the stat.
 * The base value of the stat.
 */
export type PokeAPIPokemonStat = {
  /** The stat the Pokémon has. */
  stat: PokeAPINamedAPIResource
  /** The effort points (EV) the Pokémon has in the stat. */
  effort: number
  /** The base value of the stat. */
  base_stat: number
}

/**
 * The default depiction of this Pokémon from the front in battle.
 * The shiny depiction of this Pokémon from the front in battle.
 * The female depiction of this Pokémon from the front in battle.
 * The shiny female depiction of this Pokémon from the front in battle.
 * The default depiction of this Pokémon from the back in battle.
 * The shiny depiction of this Pokémon from the back in battle.
 * The female depiction of this Pokémon from the back in battle.
 * The shiny female depiction of this Pokémon's from the back in battle.
 */
export type PokeAPIPokemonSprites = {
  /** The default depiction of this Pokémon from the front in battle. */
  front_default: string
  /** The shiny depiction of this Pokémon from the front in battle. */
  front_shiny: string
  /** The female depiction of this Pokémon from the front in battle. */
  front_female: string
  /** The shiny female depiction of this Pokémon from the front in battle. */
  front_shiny_female: string
  /** The default depiction of this Pokémon from the back in battle. */
  back_default: string
  /** The shiny depiction of this Pokémon from the back in battle. */
  back_shiny: string
  /** The female depiction of this Pokémon from the back in battle. */
  back_female: string
  /** The shiny female depiction of this Pokémon from the back in battle. */
  back_shiny_female: string
}

/**
 * The latest depiction of this Pokémon's cry.
 * The legacy depiction of this Pokémon's cry.
 */
export type PokeAPICries = {
  /** The latest depiction of this Pokémon's cry. */
  latest: string
  /** The legacy depiction of this Pokémon's cry. */
  legacy: string
}

/**
 * Pokemon (type)
 */
export type PokeAPIPokemon = {
  /** The identifier for this resource. */
  id: number

  /** The name for this resource. */
  name: string

  /** The base experience gained for defeating this Pokémon. */
  base_experience: number

  /** The height of this Pokémon in decimetres. */
  height: number

  /** Set for exactly one Pokémon used as the default for each species. */
  is_default: boolean

  /** Order for sorting. Almost national order, except families are grouped together. */
  order: number

  /** The weight of this Pokémon in hectograms. */
  weight: number

  /** A list of abilities this Pokémon could potentially have. */
  abilities: PokeAPIAbility[]

  /** A list of forms this Pokémon can take on. */
  forms: PokeAPINamedAPIResource[] // (PokemonForm)

  /** A list of game indices relevant to Pokémon item by generation. */
  game_indices: PokeAPIVersionGameIndex[]

  /** A list of items this Pokémon may be holding when encountered. */
  held_items: PokeAPIPokemonHeldItem[]

  /**
   * A link to a list of location areas, as well as encounter details pertaining to specific versions.
   */
  location_area_encounters: string

  /**
   * A list of moves along with learn methods and level details pertaining to specific version groups.
   */
  moves: PokeAPIPokemonMove[]

  /** A list of details showing types this Pokémon had in previous generations */
  past_types: PokeAPIPokemonTypePast[]

  /** A list of details showing abilities this Pokémon had in previous generations */
  past_abilities: PokeAPIPokemonAbilityPast[]

  /**
   * A set of sprites used to depict this Pokémon in the game.
   * A visual representation of the various sprites can be found at PokeAPI/sprites
   */
  sprites: PokeAPIPokemonSprites

  /**
   * A set of cries used to depict this Pokémon in the game.
   * A visual representation of the various cries can be found at PokeAPI/cries
   */
  cries: PokeAPICries

  /** The species this Pokémon belongs to. */
  species: PokeAPINamedAPIResource // (PokemonSpecies)

  /** A list of base stat values for this Pokémon. */
  stats: PokeAPIPokemonStat[]

  /** A list of details showing types this Pokémon has. */
  types: PokeAPIPokemonType[]
}

/**
 * VersionGameIndex (minimal shape used by Pokémon.game_indices)
 */
export type PokeAPIVersionGameIndex = {
  /** The game index value. */
  game_index: number
  /** The version relevant to this game index. */
  version: PokeAPINamedAPIResource
}
