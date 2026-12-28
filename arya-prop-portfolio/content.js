// Edit this file to add your own names, text, pictures and models.
// Pictures go in assets/images, FBX files in assets/models. Type the path between the quotes.
const HERO_IMAGE = "";   // e.g. "assets/images/hero.jpg"

// Order of renders: final, front, side, back, close-up, wireframe, texture maps
const PROPS = [
  { title: "Painted pine crate", text: "1,240 triangles, modelled in Blender. Worn red paint over pine, with detail carried by the texture." },
  { title: "Oak barrel with iron hoops", text: "In progress." },
  { title: "Prop 3" }, { title: "Prop 4" }, { title: "Prop 5" },
  { title: "Prop 6" }, { title: "Prop 7" }, { title: "Prop 8" }
].map(p => ({
  text: "[Short description: triangle count, software, materials]",
  renders: ["", "", "", "", "", "", ""],   // e.g. "assets/images/crate-front.jpg"
  model: "",                                // e.g. "assets/models/crate.fbx"
  ...p
}));
