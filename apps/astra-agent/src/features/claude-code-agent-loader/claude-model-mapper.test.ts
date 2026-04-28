/// <reference types="bun-types" />

import { describe, it, expect } from "bun:test"
import { mapAstraModelToOpenCode } from "./claude-model-mapper"

describe("mapAstraModelToOpenCode", () => {
  describe("#given undefined or empty input", () => {
    it("#when called with undefined #then returns undefined", () => {
      expect(mapAstraModelToOpenCode(undefined)).toBeUndefined()
    })

    it("#when called with empty string #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("")).toBeUndefined()
    })

    it("#when called with whitespace-only string #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("   ")).toBeUndefined()
    })
  })

  describe("#given Astra Code alias", () => {
    it("#when called with sonnet #then maps to anthropic claude-sonnet-4-6 object", () => {
      expect(mapAstraModelToOpenCode("sonnet")).toEqual({ providerID: "anthropic", modelID: "claude-sonnet-4-6" })
    })

    it("#when called with opus #then maps to anthropic claude-opus-4-7 object", () => {
      expect(mapAstraModelToOpenCode("opus")).toEqual({ providerID: "anthropic", modelID: "claude-opus-4-7" })
    })

    it("#when called with haiku #then maps to anthropic claude-haiku-4-5 object", () => {
      expect(mapAstraModelToOpenCode("haiku")).toEqual({ providerID: "anthropic", modelID: "claude-haiku-4-5" })
    })

    it("#when called with Sonnet (capitalized) #then maps case-insensitively to object", () => {
      expect(mapAstraModelToOpenCode("Sonnet")).toEqual({ providerID: "anthropic", modelID: "claude-sonnet-4-6" })
    })
  })

  describe("#given inherit", () => {
    it("#when called with inherit #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("inherit")).toBeUndefined()
    })
  })

  describe("#given bare Astra model name", () => {
    it("#when called with claude-sonnet-4-5-20250514 #then adds anthropic object format", () => {
      expect(mapAstraModelToOpenCode("claude-sonnet-4-5-20250514")).toEqual({ providerID: "anthropic", modelID: "claude-sonnet-4-5-20250514" })
    })

    it("#when called with claude-opus-4-7 #then adds anthropic object format", () => {
      expect(mapAstraModelToOpenCode("claude-opus-4-7")).toEqual({ providerID: "anthropic", modelID: "claude-opus-4-7" })
    })

    it("#when called with claude-haiku-4-5-20251001 #then adds anthropic object format", () => {
      expect(mapAstraModelToOpenCode("claude-haiku-4-5-20251001")).toEqual({ providerID: "anthropic", modelID: "claude-haiku-4-5-20251001" })
    })

    it("#when called with claude-3-5-sonnet-20241022 #then adds anthropic object format", () => {
      expect(mapAstraModelToOpenCode("claude-3-5-sonnet-20241022")).toEqual({ providerID: "anthropic", modelID: "claude-3-5-sonnet-20241022" })
    })
  })

  describe("#given model with dot version numbers", () => {
    it("#when called with claude-3.5-sonnet #then normalizes dots and returns object format", () => {
      expect(mapAstraModelToOpenCode("claude-3.5-sonnet")).toEqual({ providerID: "anthropic", modelID: "claude-3-5-sonnet" })
    })

    it("#when called with claude-3.5-sonnet-20241022 #then normalizes dots and returns object format", () => {
      expect(mapAstraModelToOpenCode("claude-3.5-sonnet-20241022")).toEqual({ providerID: "anthropic", modelID: "claude-3-5-sonnet-20241022" })
    })
  })

  describe("#given model already in provider/model format", () => {
    it("#when called with anthropic/claude-sonnet-4-6 #then splits into object format", () => {
      expect(mapAstraModelToOpenCode("anthropic/claude-sonnet-4-6")).toEqual({ providerID: "anthropic", modelID: "claude-sonnet-4-6" })
    })

    it("#when called with anthropic/claude-3.5-sonnet #then normalizes dots before splitting into object format", () => {
      expect(mapAstraModelToOpenCode("anthropic/claude-3.5-sonnet")).toEqual({ providerID: "anthropic", modelID: "claude-3-5-sonnet" })
    })

    it("#when called with openai/gpt-5.2 #then splits into object format", () => {
      expect(mapAstraModelToOpenCode("openai/gpt-5.2")).toEqual({ providerID: "openai", modelID: "gpt-5.2" })
    })
  })

  describe("#given non-Astra bare model", () => {
    it("#when called with gpt-5.2 #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("gpt-5.2")).toBeUndefined()
    })

    it("#when called with gemini-3-flash #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("gemini-3-flash")).toBeUndefined()
    })
  })

  describe("#given prototype property name", () => {
    it("#when called with constructor #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("constructor")).toBeUndefined()
    })

    it("#when called with toString #then returns undefined", () => {
      expect(mapAstraModelToOpenCode("toString")).toBeUndefined()
    })
  })

  describe("#given model with leading/trailing whitespace", () => {
    it("#when called with padded string #then trims before returning object format", () => {
      expect(mapAstraModelToOpenCode("  claude-sonnet-4-6  ")).toEqual({ providerID: "anthropic", modelID: "claude-sonnet-4-6" })
    })
  })
})
