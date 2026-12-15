/**
 * Boundary for automated species identification from a photo.
 * No provider is connected in the prototype and no model is trained.
 * Candidates for a later phase: an external identification API with a
 * European taxonomy, called from a server function so keys stay private.
 * Suggestions must always be confirmed by the observer, never auto-applied.
 */
export interface IdentificationSuggestion {
  scientificName: string
  commonName?: string
  score: number
}

export interface SpeciesIdentifier {
  readonly available: boolean
  suggest(image: Blob): Promise<IdentificationSuggestion[]>
}

export const identifier: SpeciesIdentifier = {
  available: false,
  async suggest() {
    return []
  },
}
