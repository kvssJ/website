import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Java tutorials",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "google", tagId: 'G-9Y1SY26HZ2'
    },
    locale: "en-US",
    baseUrl: "kvssj.github.io/website",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      // Same type system as the portfolio site: Space Grotesk for text,
      // JetBrains Mono for code and for section/label text (see custom.scss).
      typography: {
        header: "Space Grotesk",
        body: "Space Grotesk",
        code: "JetBrains Mono",
      },
      // Neutral black / white with the portfolio's yellow (#ffef09) as the only accent.
      // Light mode keeps links black (yellow underline) because yellow text on white is unreadable.
      colors: {
        lightMode: {
          light: "#fafaf8",
          lightgray: "#e2e2de",
          gray: "#737373",
          darkgray: "#2b2b2b",
          dark: "#080808",
          secondary: "#080808",
          tertiary: "#7a6700",
          highlight: "rgba(255, 239, 9, 0.22)",
          textHighlight: "#ffef0966",
        },
        darkMode: {
          light: "#080808",
          lightgray: "#2a2a2a",
          gray: "#9a9a9a",
          darkgray: "#d6d6d6",
          dark: "#ffffff",
          secondary: "#ffef09",
          tertiary: "#ffe45c",
          highlight: "rgba(255, 239, 9, 0.10)",
          textHighlight: "#ffef0944",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Embeds(),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config

  },
}

export default config
