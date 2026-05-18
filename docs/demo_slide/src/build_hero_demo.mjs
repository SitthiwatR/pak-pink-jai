/** @jsxRuntime automatic */
/** @jsxImportSource @oai/artifact-tool/presentation-jsx */

import fs from "node:fs/promises";
import path from "node:path";
import {
  Presentation,
  PresentationFile,
  row,
  column,
  grid,
  layers,
  panel,
  text,
  image,
  shape,
  rule,
  fill,
  hug,
  fixed,
  wrap,
  grow,
  fr,
  auto,
} from "@oai/artifact-tool";

const W = 1920;
const H = 1080;
const deckRoot = path.resolve(".");
const repoRoot = path.resolve(deckRoot, "..", "..");
const logoPath = path.join(repoRoot, "public", "logo.png");

const colors = {
  paper: "#F8F5EE",
  ink: "#13231A",
  muted: "#637066",
  green: "#40916C",
  deepGreen: "#1B4332",
  mint: "#D8F3DC",
  softBlue: "#DFF3F7",
  softYellow: "#FFF3B0",
  clay: "#E07A5F",
  white: "#FFFFFF",
  line: "#DDE7D9",
};

const font = "Aptos";
const titleStyle = { typeface: font, fontSize: 66, bold: true, color: colors.ink };
const subtitleStyle = { typeface: font, fontSize: 28, color: colors.muted, lineSpacing: 1.12 };
const labelStyle = { typeface: font, fontSize: 18, bold: true, color: colors.deepGreen };
const bodyStyle = { typeface: font, fontSize: 24, color: colors.muted, lineSpacing: 1.12 };

function t(value, options = {}) {
  return text(value, {
    width: options.width ?? fill,
    height: options.height ?? hug,
    style: options.style,
    name: options.name,
    columnSpan: options.columnSpan,
    rowSpan: options.rowSpan,
  });
}

function pill(name, value, fillColor, textColor = colors.deepGreen) {
  return panel(
    {
      name,
      width: fill,
      height: fixed(54),
      fill: fillColor,
      line: { color: "#00000000", width: 0 },
      borderRadius: 28,
      padding: { x: 20, y: 12 },
      align: "center",
      justify: "center",
    },
    t(value, {
      name: `${name}-text`,
      width: fill,
      style: { typeface: font, fontSize: 18, bold: true, color: textColor, alignment: "center" },
    }),
  );
}

function phoneMockup() {
  return layers(
    { name: "phone-mockup", width: fixed(500), height: fixed(880), alignItems: "center", justifyItems: "center" },
    [
      shape({
        name: "phone-shadow",
        width: fixed(430),
        height: fixed(820),
        fill: "#00000018",
        line: { color: "#00000000", width: 0 },
        borderRadius: 68,
      }),
      panel(
        {
          name: "phone-shell",
          width: fixed(410),
          height: fixed(800),
          fill: "#111111",
          line: { color: "#111111", width: 4 },
          borderRadius: 60,
          padding: 16,
          align: "center",
          justify: "center",
        },
        panel(
          {
            name: "phone-screen",
            width: fill,
            height: fill,
            fill: colors.paper,
            line: { color: "#00000000", width: 0 },
            borderRadius: 46,
            padding: { x: 28, y: 30 },
          },
          column({ name: "phone-content", width: fill, height: fill, gap: 18 }, [
            row({ name: "phone-top", width: fill, height: hug, align: "center", gap: 10 }, [
              image({
                name: "phone-logo",
                path: logoPath,
                width: fixed(44),
                height: fixed(44),
                fit: "contain",
                alt: "Pak Pink Jai logo",
              }),
              t("Hi Mint", {
                name: "phone-greeting",
                width: fill,
                style: { typeface: font, fontSize: 24, bold: true, color: colors.ink },
              }),
            ]),
            panel(
              {
                name: "phone-hero",
                width: fill,
                height: fixed(220),
                fill: "#EAF7E7",
                line: { color: "#00000000", width: 0 },
                borderRadius: 34,
                padding: { x: 24, y: 24 },
              },
              column({ name: "phone-hero-stack", width: fill, height: fill, gap: 12 }, [
                t("Take one gentle pause.", {
                  name: "phone-hero-title",
                  style: { typeface: font, fontSize: 34, bold: true, color: colors.deepGreen, lineSpacing: 1.0 },
                }),
                t("Name what you feel. Then choose one small next step.", {
                  name: "phone-hero-copy",
                  style: { typeface: font, fontSize: 20, color: colors.muted, lineSpacing: 1.1 },
                }),
                row({ name: "phone-actions", width: fill, height: hug, gap: 12 }, [
                  pill("checkin-pill", "Check in", colors.green, colors.white),
                  pill("talk-pill", "Talk it out", colors.white, colors.deepGreen),
                ]),
              ]),
            ),
            panel(
              {
                name: "phone-flow-card",
                width: fill,
                height: fill,
                fill: colors.white,
                line: { color: colors.line, width: 2 },
                borderRadius: 28,
                padding: { x: 22, y: 22 },
              },
              column({ name: "phone-flow-stack", width: fill, height: fill, gap: 16 }, [
                t("Hero demo path", {
                  name: "phone-flow-label",
                  style: { typeface: font, fontSize: 18, bold: true, color: colors.green },
                }),
                row({ name: "phone-mood-pills", width: fill, height: hug, gap: 8 }, [
                  pill("normal-pill", "Normal", colors.mint),
                  pill("tired-pill", "Tired", colors.softYellow),
                ]),
                t("AI reflects the user's words, then asks one clarifying question.", {
                  name: "phone-chat-preview",
                  style: { typeface: font, fontSize: 19, color: colors.ink, lineSpacing: 1.1 },
                }),
                panel(
                  {
                    name: "phone-next-step",
                    width: fill,
                    height: hug,
                    fill: colors.softBlue,
                    line: { color: "#00000000", width: 0 },
                    borderRadius: 20,
                    padding: { x: 18, y: 16 },
                  },
                  t("Next step: take 3 breaths, then write one action you can do today.", {
                    name: "phone-next-step-text",
                    style: { typeface: font, fontSize: 18, bold: true, color: colors.deepGreen, lineSpacing: 1.08 },
                  }),
                ),
              ]),
            ),
          ]),
        ),
      ),
      shape({
        name: "phone-notch",
        width: fixed(138),
        height: fixed(34),
        fill: "#111111",
        line: { color: "#111111", width: 0 },
        borderRadius: 18,
      }),
    ],
  );
}

function stepBlock(num, title, copy, accent) {
  return row({ name: `step-${num}`, width: fill, height: hug, gap: 20, align: "start" }, [
    panel(
      {
        name: `step-${num}-number`,
        width: fixed(64),
        height: fixed(64),
        fill: accent,
        line: { color: "#00000000", width: 0 },
        borderRadius: 32,
        align: "center",
        justify: "center",
      },
      t(String(num), {
        name: `step-${num}-number-text`,
        width: fill,
        style: { typeface: font, fontSize: 28, bold: true, color: num === 2 ? colors.ink : colors.white, alignment: "center" },
      }),
    ),
    column({ name: `step-${num}-copy`, width: fill, height: hug, gap: 7 }, [
      t(title, {
        name: `step-${num}-title`,
        style: { typeface: font, fontSize: 30, bold: true, color: colors.ink },
      }),
      t(copy, {
        name: `step-${num}-body`,
        width: wrap(700),
        style: bodyStyle,
      }),
    ]),
  ]);
}

async function build() {
  await fs.mkdir("output", { recursive: true });
  await fs.mkdir("scratch", { recursive: true });

  const presentation = Presentation.create({ slideSize: { width: W, height: H } });
  const slide = presentation.slides.add();

  slide.compose(
    layers({ name: "slide-stage", width: fill, height: fill }, [
      shape({
        name: "background",
        width: fixed(W),
        height: fixed(H),
        fill: colors.paper,
        line: { color: "#00000000", width: 0 },
      }),
      shape({
        name: "left-color-field",
        width: fixed(690),
        height: fixed(H),
        fill: "#E5F4DE",
        line: { color: "#00000000", width: 0 },
      }),
      grid(
        {
          name: "main-grid",
          width: fill,
          height: fill,
          columns: [fixed(610), fr(1)],
          rows: [auto, fr(1), auto],
          columnGap: 82,
          rowGap: 34,
          padding: { x: 86, y: 64 },
        },
        [
          column({ name: "title-stack", width: fill, height: hug, columnSpan: 2, gap: 12 }, [
            row({ name: "brand-row", width: fill, height: hug, gap: 14, align: "center" }, [
              image({
                name: "deck-logo",
                path: logoPath,
                width: fixed(56),
                height: fixed(56),
                fit: "contain",
                alt: "Pak Pink Jai logo",
              }),
              t("Pak Pink Jai demo", {
                name: "eyebrow",
                width: fill,
                style: { typeface: font, fontSize: 22, bold: true, color: colors.green },
              }),
            ]),
            t("Hero function: a 10-second gentle pause", {
              name: "slide-title",
              style: titleStyle,
            }),
            t("The first demo should show how Pak Pink Jai turns a vague feeling into one safe next step.", {
              name: "slide-subtitle",
              width: wrap(1180),
              style: subtitleStyle,
            }),
          ]),
          row({ name: "phone-region", width: fill, height: fill, align: "center", justify: "center" }, [phoneMockup()]),
          column({ name: "explain-region", width: fill, height: fill, gap: 32 }, [
            panel(
              {
                name: "hero-claim-band",
                width: fill,
                height: hug,
                fill: colors.deepGreen,
                line: { color: "#00000000", width: 0 },
                borderRadius: 34,
                padding: { x: 34, y: 26 },
              },
              column({ name: "claim-copy", width: fill, height: hug, gap: 7 }, [
                t("Not just a chatbot.", {
                  name: "claim-title",
                  style: { typeface: font, fontSize: 30, bold: true, color: colors.mint },
                }),
                t("It is a guided mood-to-action loop.", {
                  name: "claim-body",
                  style: { typeface: font, fontSize: 42, bold: true, color: colors.white },
                }),
              ]),
            ),
            stepBlock(1, "Check in", "User selects current mood and context in a few taps.", colors.green),
            stepBlock(2, "Reflect with AI", "AI listens, mirrors the feeling, and asks a gentle question.", colors.softYellow),
            stepBlock(3, "Choose one next step", "The app suggests a small action: breathe, journal, music, place, or tarot-style comfort.", colors.clay),
            rule({ name: "safety-rule", width: fill, stroke: colors.line, weight: 2 }),
            t("Safety boundary: non-clinical support only. No diagnosis, therapy, crisis care, or fortune-telling prediction claims.", {
              name: "safety-line",
              style: { typeface: font, fontSize: 19, bold: true, color: colors.muted, lineSpacing: 1.08 },
            }),
          ]),
          t("Demo opening line: \"When Mint feels stressed or uncertain, Pak Pink Jai helps them pause, name the feeling, and pick one better next action.\"",
            {
              name: "speaker-line",
              columnSpan: 2,
              style: { typeface: font, fontSize: 24, bold: true, color: colors.deepGreen, lineSpacing: 1.08 },
            }),
        ],
      ),
    ]),
    { frame: { left: 0, top: 0, width: W, height: H }, baseUnit: 8 },
  );

  const pptxBlob = await PresentationFile.exportPptx(presentation);
  await pptxBlob.save("output/pak-pink-jai-hero-demo-slide.pptx");

  const pngBlob = await presentation.export({ slide, format: "png" });
  await pngBlob.save("scratch/pak-pink-jai-hero-demo-slide.png");

  const layoutBlob = await presentation.export({ slide, format: "layout" });
  await layoutBlob.save("scratch/pak-pink-jai-hero-demo-slide.layout.json");

  await fs.writeFile(
    "scratch/qa-notes.json",
    `${JSON.stringify({
      slide_count: 1,
      title: "Hero function: a 10-second gentle pause",
      safety_boundary_included: true,
      output: "output/pak-pink-jai-hero-demo-slide.pptx",
      preview: "scratch/pak-pink-jai-hero-demo-slide.png",
      layout: "scratch/pak-pink-jai-hero-demo-slide.layout.json",
    }, null, 2)}\n`,
    "utf8",
  );
}

await build();
