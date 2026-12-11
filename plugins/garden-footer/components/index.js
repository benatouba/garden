import { readFileSync } from "node:fs"
import { join } from "node:path"
import { h } from "preact"

const quartzVersion = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8")).version

const style = `
footer.garden-footer {
  text-align: left;
  margin-top: 2rem;
  margin-bottom: 2.25rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color, var(--lightgray));
  opacity: 1;
}

footer.garden-footer .garden-footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.15rem 1.5rem;
}

footer.garden-footer .garden-footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
}

footer.garden-footer .garden-footer-name {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--page-text, var(--dark));
}

footer.garden-footer .garden-footer-tagline {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--page-text-muted, var(--gray));
}

footer.garden-footer .garden-footer-location {
  margin: 0.1rem 0 0;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.76rem;
  line-height: 1.4;
  color: var(--page-text-muted, var(--gray));
}

footer.garden-footer .garden-footer-location svg {
  color: var(--primary, var(--secondary));
  flex-shrink: 0;
}

footer.garden-footer ul.garden-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

footer.garden-footer ul.garden-footer-links li {
  margin: 0;
}

footer.garden-footer ul.garden-footer-links a {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.65rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--page-text-muted, var(--darkgray));
  background: var(--chip-bg, transparent);
  border: 1px solid var(--border-color, var(--lightgray));
  text-decoration: none;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

footer.garden-footer ul.garden-footer-links a:hover {
  color: var(--primary, var(--secondary));
  border-color: var(--primary-border, var(--secondary));
  background: var(--primary-muted, var(--highlight));
}

footer.garden-footer .garden-footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-top: 1.15rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-color, var(--lightgray));
}

footer.garden-footer .garden-footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.9rem;
}

footer.garden-footer .garden-footer-legal a {
  font-size: 0.78rem;
  font-weight: 400;
  color: var(--page-text-muted, var(--gray));
  text-decoration: none;
  padding: 0.15rem 0.2rem;
  border-radius: 4px;
  transition: color 0.15s ease;
}

footer.garden-footer .garden-footer-legal a:hover {
  color: var(--primary, var(--secondary));
}

footer.garden-footer .garden-footer-built {
  margin: 0;
  font-size: 0.72rem;
  color: var(--page-text-muted, var(--gray));
}

footer.garden-footer .garden-footer-built a {
  font-weight: 600;
  color: var(--page-text-muted, var(--gray));
}

footer.garden-footer .garden-footer-built a:hover {
  color: var(--primary, var(--secondary));
}

@media all and (max-width: 600px) {
  footer.garden-footer .garden-footer-top,
  footer.garden-footer .garden-footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
`

const externalProps = { target: "_blank", rel: "noopener noreferrer" }

const legalLinks = [
  { label: "Impressum", href: "https://benrlschmidt.de/impressum" },
  { label: "Privacy Policy", href: "https://benrlschmidt.de/privacy" },
  { label: "Terms of Use", href: "https://benrlschmidt.de/terms" },
]

export const Footer = (userOpts = {}) => {
  const links = userOpts.links ?? {}

  const GardenFooter = () => {
    const year = new Date().getFullYear()
    return h("footer", { class: "garden-footer" }, [
      h("div", { class: "garden-footer-top", key: "top" }, [
        h("div", { class: "garden-footer-brand", key: "brand" }, [
          h(
            "p",
            { class: "garden-footer-name", key: "name" },
            `© ${year} Dr. Benjamin Schmidt · Digital Garden`,
          ),
          h(
            "p",
            { class: "garden-footer-tagline", key: "tagline" },
            "Climate Scientist · Regional Climate Modelling, Downscaling, and Scientific Data Systems",
          ),
          h("p", { class: "garden-footer-location", key: "location" }, [
            h(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "14",
                height: "14",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true",
                key: "pin",
              },
              [
                h("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", key: "p1" }),
                h("circle", { cx: "12", cy: "10", r: "3", key: "c1" }),
              ],
            ),
            "Berlin, Germany",
          ]),
        ]),
        h(
          "ul",
          { class: "garden-footer-links", key: "links" },
          Object.entries(links).map(([text, link]) =>
            h("li", { key: link }, [h("a", { href: link, ...externalProps }, text)]),
          ),
        ),
      ]),
      h("div", { class: "garden-footer-bottom", key: "bottom" }, [
        h(
          "nav",
          { class: "garden-footer-legal", "aria-label": "Legal information", key: "legal" },
          legalLinks.map((item) =>
            h("a", { href: item.href, ...externalProps, key: item.href }, item.label),
          ),
        ),
        h("p", { class: "garden-footer-built", key: "built" }, [
          "Built with ",
          h(
            "a",
            { href: "https://quartz.jzhao.xyz/", ...externalProps, key: "quartz" },
            `Quartz v${quartzVersion}`,
          ),
        ]),
      ]),
    ])
  }

  GardenFooter.css = style
  return GardenFooter
}

export default { Footer }
