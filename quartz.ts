import { componentRegistry } from "./quartz/components"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

componentRegistry.setOptionOverrides("explorer", {
  filterFn: () => true,
  folderDefaultState: "open",
  folderClickBehavior: "collapse",
  mapFn: (node: { displayName?: string }) => {
    if (!node.displayName) {
      return node
    }

    const withoutPrefix = node.displayName.replace(/^\d{2}_/, "")
    const normalized = /^[0-9a-z_-]+$/.test(withoutPrefix)
      ? withoutPrefix.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim()
      : withoutPrefix.trim()

    if (normalized) {
      node.displayName = normalized
    }

    return node
  },
})

componentRegistry.setOptionOverrides("recent-notes", {
  filter: (file: { slug?: string }) => file.slug !== "index",
})

export default await loadQuartzConfig()
export const layout = await loadQuartzLayout()
