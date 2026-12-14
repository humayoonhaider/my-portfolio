import { PORTFOLIO_PROJECTS, computeCardTilt } from "./projectsMeta.js";

test("PORTFOLIO_PROJECTS contains exactly 5 curated projects (1 kept + 4 new)", () => {
  expect(PORTFOLIO_PROJECTS).toHaveLength(5);

  const urls = PORTFOLIO_PROJECTS.map((p) => p.liveUrl);
  expect(urls).toContain("https://mis-for-school.vercel.app/");
  expect(urls).toContain("https://mdcat.zenvex.workers.dev/");
  expect(urls).toContain("https://aureliagrandhotel.vercel.app/");
  expect(urls).toContain("https://novarobots.vercel.app/");
  expect(urls).toContain("https://zenvexai.zenvex.workers.dev/");

  // Removed 2 old projects should not be present
  expect(urls).not.toContain("https://e-commerece-shop.vercel.app/");
  expect(urls).not.toContain("https://intelligence-hub-drab.vercel.app/");
});

test("every project has required metadata and wallpaperKey", () => {
  for (const project of PORTFOLIO_PROJECTS) {
    expect(project.id).toBeTruthy();
    expect(project.number).toBeTruthy();
    expect(project.titleHighlight).toBeTruthy();
    expect(project.wallpaperKey).toBeTruthy();
    expect(project.description.length).toBeGreaterThan(20);
    expect(Array.isArray(project.tech) && project.tech.length >= 3).toBe(true);
    expect(project.problem).toBeTruthy();
    expect(project.built).toBeTruthy();
    expect(project.liveUrl).toMatch(/^https:\/\//);
  }
});

test("computeCardTilt centers at 0deg and clamps corners cleanly", () => {
  expect(computeCardTilt(0.5, 0.5, 6)).toEqual({ rotateX: 0, rotateY: 0 });
  expect(computeCardTilt(1, 0, 6)).toEqual({ rotateX: 6, rotateY: 6 });
  expect(computeCardTilt(-0.5, 2, 6)).toEqual({ rotateX: -6, rotateY: -6 });
});

test("pre-push corrections: honest stack and demo/access labels", () => {
  const byId = Object.fromEntries(PORTFOLIO_PROJECTS.map((p) => [p.id, p]));
  expect(byId["school-mis"].tech.join(" ")).toMatch(/Supabase/);
  expect(byId["school-mis"].tech.join(" ")).toMatch(/TypeScript/);
  expect(byId["school-mis"].tech).not.toContain("JSON Server");
  expect(byId["aurelia-grand-hotel"].number).toMatch(/CONCEPT DEMO/);
  expect(byId["aurelia-grand-hotel"].note).toMatch(/Concept demo/);
  expect(byId["meridian-mdcat"].note).toMatch(/Private access/);
});
