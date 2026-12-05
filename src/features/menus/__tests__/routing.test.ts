import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

import { localeConfig, type Locale } from "../../../core/i18n/config/locales.ts";
import { menuProviders } from "../data/providers.ts";
import {
  composeMenuLanguageHref,
  getLocalizedMenuStaticPaths,
  getMenuContentPath,
  getMenuStaticPaths,
} from "../routing/paths.ts";
import type { MenuProvider } from "../types/index.ts";

const fixtureProviders: MenuProvider[] = [
  {
    id: "provider-fixture-01",
    slug: "first-provider",
    config: {
      backgroundColor: "#ffffff",
      surfaceColor: "#ffffff",
      textColor: "#000000",
      mutedTextColor: "#444444",
      accentColor: "#999999",
    },
    menu: { sections: [] },
  },
  {
    id: "provider-fixture-02",
    slug: "second-provider",
    config: {
      backgroundColor: "#ffffff",
      surfaceColor: "#ffffff",
      textColor: "#000000",
      mutedTextColor: "#444444",
      accentColor: "#999999",
    },
    menu: { sections: [] },
  },
];

const localizePath = (path: string, locale: Locale) => {
  const prefix = localeConfig[locale].path;
  return `${prefix ? `/${prefix}` : ""}${path}/`;
};

test("static paths enumerate only canonical providers in EN, ES, and FR", () => {
  const english = getMenuStaticPaths(fixtureProviders);
  assert.deepEqual(
    english.map(({ params }) => params),
    [{ provider: "first-provider" }, { provider: "second-provider" }],
  );
  assert.equal(english[0].props.provider, fixtureProviders[0]);

  const localized = getLocalizedMenuStaticPaths(fixtureProviders);
  assert.deepEqual(
    localized.map(({ params }) => params),
    [
      { locale: "es", provider: "first-provider" },
      { locale: "es", provider: "second-provider" },
      { locale: "fr", provider: "first-provider" },
      { locale: "fr", provider: "second-provider" },
    ],
  );
  assert.equal(localized[0].props.provider, fixtureProviders[0]);
  assert.deepEqual(
    getMenuStaticPaths(fixtureProviders).map(({ params }) => params.provider),
    ["first-provider", "second-provider"],
  );
  assert.equal(getMenuContentPath(fixtureProviders[0]), "/menu/first-provider");
  assert.ok(!english.some(({ params }) => params.provider === "unknown-provider"));
});

test("production registry emits localized Alfajores Fleur and Noche Velitas pages", async () => {
  assert.deepEqual(
    getMenuStaticPaths(menuProviders).map(({ params }) => params),
    [{ provider: "alfajores-fleur" }, { provider: "noche-velitas" }],
  );
  assert.deepEqual(
    getLocalizedMenuStaticPaths(menuProviders).map(({ params }) => params),
    [
      { locale: "es", provider: "alfajores-fleur" },
      { locale: "es", provider: "noche-velitas" },
      { locale: "fr", provider: "alfajores-fleur" },
      { locale: "fr", provider: "noche-velitas" },
    ],
  );

  const distUrl = new URL("../../../../dist/", import.meta.url);
  for (const path of [
    "menu/alfajores-fleur/index.html",
    "es/menu/alfajores-fleur/index.html",
    "fr/menu/alfajores-fleur/index.html",
    "menu/noche-velitas/index.html",
    "es/menu/noche-velitas/index.html",
    "fr/menu/noche-velitas/index.html",
  ]) {
    await assert.doesNotReject(stat(new URL(path, distUrl)));
  }
  const qrEntry = await readFile(new URL("tree/index.html", distUrl), "utf8");
  assert.match(qrEntry, /http-equiv="refresh" content="0;url=\/es\/tree\//);
  for (const [prefix, treePath] of [
    ["", "tree/en/"],
    ["es/", "es/tree/"],
    ["fr/", "fr/tree/"],
  ]) {
    const tree = await readFile(new URL(`${treePath}index.html`, distUrl), "utf8");
    assert.ok(tree.includes('href="/es/menu/noche-velitas/"'));
    assert.match(tree, /<img[^>]*class="tree-link-card__photo"/);
    assert.match(tree, /hreflang="en-CA" href="[^"]*\/tree\/en\/"/);
    const menu = await readFile(
      new URL(`${prefix}menu/noche-velitas/index.html`, distUrl),
      "utf8",
    );
    assert.equal((menu.match(/aria-haspopup="dialog"/g) ?? []).length, 8);
    assert.equal((menu.match(/class="menu-page__tree-price"/g) ?? []).length, 8);
    assert.equal((menu.match(/<img[^>]*class="[^"]*menu-page__tree-image"/g) ?? []).length, 8);
    assert.equal((menu.match(/<img[^>]*class="menu-page__dish-photo"/g) ?? []).length, 8);
    assert.ok(menu.includes("menu-page--tree"));
    assert.match(
      menu,
      /<h1[^>]*>Noche Velitas\s*<span[^>]*aria-hidden="true">🎄 🕯️ 🇨🇴<\/span>/,
    );
    assert.ok(menu.includes("tree-link--velitas"));
    assert.match(menu, /<p class="tree-link__tagline">[^<]+<\/p>/);
    for (const oldSlug of ["bocaditos", "noche-velita"]) {
      const legacy = await readFile(
        new URL(`${prefix}menu/${oldSlug}/index.html`, distUrl),
        "utf8",
      );
      assert.ok(legacy.includes(`url=/${prefix}menu/noche-velitas`));
    }
    assert.ok(menu.includes(`class="tree-link__brand-frame" href="/${treePath}"`));
    assert.ok(menu.includes("mosaique-tree-link-theme"));
    assert.ok(!menu.includes("mosaique-web-theme"));
  }
  for (const path of ["en/menu/alfajores-fleur/index.html", "menu/first-provider/index.html"]) {
    await assert.rejects(stat(new URL(path, distUrl)), { code: "ENOENT" });
  }
});

test("Alfajores Fleur language targets preserve its slug without an English prefix", () => {
  for (const [locale, expected] of [
    ["en", "/menu/alfajores-fleur/?table=4#desserts"],
    ["es", "/es/menu/alfajores-fleur/?table=4#desserts"],
    ["fr", "/fr/menu/alfajores-fleur/?table=4#desserts"],
  ] as const) {
    assert.equal(
      composeMenuLanguageHref(
        menuProviders[0],
        locale,
        "/menu/alfajores-fleur?table=4#desserts",
        localizePath,
      ),
      expected,
    );
  }
});

test("language targets keep provider identity, query, and hash", () => {
  const provider = fixtureProviders[0];
  assert.equal(
    composeMenuLanguageHref(
      provider,
      "es",
      "/menu/first-provider?table=4#drinks",
      localizePath,
    ),
    "/es/menu/first-provider/?table=4#drinks",
  );
  assert.equal(
    composeMenuLanguageHref(
      provider,
      "fr",
      "/es/menu/first-provider?table=4#drinks",
      localizePath,
    ),
    "/fr/menu/first-provider/?table=4#drinks",
  );
  assert.equal(
    composeMenuLanguageHref(
      provider,
      "en",
      "/fr/menu/first-provider?table=4#drinks",
      localizePath,
    ),
    "/menu/first-provider/?table=4#drinks",
  );
  assert.throws(
    () =>
      composeMenuLanguageHref(provider, "de" as Locale, "/menu/first-provider", localizePath),
    /Unsupported menu locale/,
  );
});
