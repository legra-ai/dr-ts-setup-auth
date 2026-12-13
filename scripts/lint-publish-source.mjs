import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import process from "node:process"
import { URL } from "node:url"

const repository = process.env.GITHUB_REPOSITORY
assert.ok(
  repository,
  "GITHUB_REPOSITORY must identify the publishing repository"
)
const manifest = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8")
)
assert.equal(
  manifest.repository?.url,
  `https://github.com/${repository}.git`,
  "package.json must point to the repository that publishes through npm OIDC"
)
