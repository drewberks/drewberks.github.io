// ==============================================================
//  YOUR WORK LIST  —  this is the only file you edit to add art.
// ==============================================================
//  One line per image. To add a piece:
//    1. Put the picture in the "images" folder (keep it under ~1600 px wide;
//       use lowercase letters and dashes in the file name, no spaces).
//    2. Copy any line below, paste it, and change the words in quotes.
//    3. Keep the comma at the end of every line.
//  Leave a field as "" if you don't know it; it just won't show.
//  Extra photos of the same piece (installation views, details): add
//    more: ["images/one.jpg", "images/two.jpg"]
//  They show up on that piece's own page, not in the grid.
//  Newest work goes at the top. The Work page groups everything by year.
//  The home page's "draw a card" picks a random line from this list.
// ==============================================================

var WORKS = [
  { title: "Untitled (triptych)", year: 2026, medium: "Oil and acrylic on repurposed metal cart shelving", size: "36 x 23.5 in each panel", note: "", image: "images/2026-untitled-triptych.jpg", more: ["images/2026-untitled-triptych-installation-view.jpg", "images/2026-untitled-triptych-panel-1.jpg", "images/2026-untitled-triptych-panel-2.jpg", "images/2026-untitled-triptych-panel-3.jpg"] },
  { title: "Untitled", year: 2026, medium: "Oil", size: "11 x 14 in", note: "", image: "images/2026-untitled-oil-11-x-14-in.jpg" },
  { title: "Untitled", year: 2026, medium: "Oil, graphite and pen on salvaged MDF", size: "11.5 x 10.75 in", note: "", image: "images/2026-untitled-oil-graphite-and-pen-on-mdf-11-5-x-10-75-in.jpg" },
  { title: "Untitled", year: 2026, medium: "Oil", size: "14 x 17 in", note: "", image: "images/2026-untitled-oil-14-x-17-in.jpg" },
  { title: "Untitled", year: 2026, medium: "Oil", size: "17 x 17 in", note: "", image: "images/2026-untitled-oil-17-x-17-in.jpg" },
  { title: "Untitled", year: 2026, medium: "Graphite and pen", size: "11 x 14 in", note: "", image: "images/2026-untitled-graphite-and-pen-11-x-14-in.jpg" },
  { title: "Wind", year: 2026, medium: "Collage and ink", size: "11 x 14 in", note: "", image: "images/2026-wind-11-x-14-in.jpg" },
  { title: "CHANGE", year: 2026, medium: "Oil, graphite and colored pencil", size: "19 x 12 in", note: "", image: "images/2026-change.jpg" },
  { title: "Begin—End", year: 2026, medium: "Oil", size: "39 x 27 in", note: "", image: "images/2026-beginend.jpg" },
  { title: "A—B", year: 2026, medium: "Oil, pen, graphite and dirt", size: "39 x 27 in", note: "", image: "images/2026-ab.jpg" },
  { title: "Now", year: 2026, medium: "Oil, graphite and colored pencil", size: "39 x 27 in", note: "", image: "images/2026-now.jpg" },
  { title: "Build Up", year: 2026, medium: "Pen and oil", size: "27 x 19 in", note: "", image: "images/2026-build-up.jpg" },
  { title: "World of Measurement", year: 2026, medium: "Collage", size: "21 x 15 in", note: "", image: "images/2026-world-of-measurement.jpg" },
  { title: "Time Is Not Emotionally Neutral", year: 2026, medium: "Oil", size: "11.7 x 8.3 in", note: "", image: "images/2026-time-is-not-emotionally-neutral.jpg" },
  { title: "Untitled (calendar)", year: 2026, medium: "Graphite, colored pencil, pen and masking tape", size: "13.5 x 10.5 in", note: "", image: "images/2026-untitled-calendar.jpg" },
  { title: "Untitled (pink and black series), 1", year: 2026, medium: "Monoprint screenprint", size: "11.7 x 8.3 in", note: "", image: "images/2026-untitled-pink-and-black-1.jpg" },
  { title: "Untitled (pink and black series), 2", year: 2026, medium: "Monoprint screenprint", size: "11.7 x 8.3 in", note: "", image: "images/2026-untitled-pink-and-black-2.jpg" },
  { title: "Untitled (pink and black series), 3", year: 2026, medium: "Monoprint screenprint", size: "11.7 x 8.3 in", note: "", image: "images/2026-untitled-pink-and-black-3.jpg" },
  { title: "Past Present Future", year: 2026, medium: "Monoprint screenprint", size: "19 3/4 x 27 1/2 in", note: "From a series of three", image: "images/2026-past-present-future.jpg" },
  { title: "Present Future Past", year: 2026, medium: "Monoprint screenprint", size: "19 3/4 x 27 1/2 in", note: "From a series of three", image: "images/2026-present-future-past.jpg" },
  { title: "Future Past Present", year: 2026, medium: "Monoprint screenprint", size: "19 3/4 x 27 1/2 in", note: "From a series of three", image: "images/2026-future-past-present.jpg" },
  { title: "Pigeon Mural", year: 2026, medium: "Paint on a shop shutter", size: "approx. 6.5 x 11.5 ft", note: "Florence, Italy", image: "images/2026-pigeon-mural-finished.jpg", more: ["images/2026-pigeon-mural-in-progress.jpg", "images/2026-pigeon-mural.jpg"] },
  { title: "Trust in the Moment", year: 2026, medium: "", size: "", note: "Solo exhibition, ON Gallery, Florence", image: "images/2026-trust-in-the-moment-installation-view.jpg" },
  { title: "The Scale of a Human Life", year: 2025, medium: "Acrylic", size: "58 x 58 in", note: "", image: "images/2025-the-scale-of-a-human-life.jpg" },
  { title: "Singularity", year: 2025, medium: "Acrylic and spray paint", size: "37 x 45 in", note: "", image: "images/2025-singularity.jpg" },
  { title: "Ambient Uncertainty", year: 2025, medium: "Oil", size: "34 x 40 in", note: "", image: "images/2025-ambient-uncertainty.jpg" },
  { title: "The Emphatic Battle of the Bird and the Sun", year: 2025, medium: "Oil", size: "24 x 20 in", note: "", image: "images/2025-the-emphatic-battle-of-the-bird-and-the-sun.jpg" },
  { title: "Bonita Ranita", year: 2025, medium: "Acrylic", size: "24 x 20 in", note: "", image: "images/2025-bonita-ranita.jpg" },
  { title: "Weapon Against Reality", year: 2025, medium: "Oil", size: "40 x 60 in", note: "", image: "images/2025-weapon-against-reality.jpg" },
  { title: "The Cage", year: 2025, medium: "Acrylic", size: "30 in diameter", note: "", image: "images/2025-the-cage.jpg" },
  { title: "Bird Is the Word", year: 2025, medium: "Acrylic", size: "9 x 12 in", note: "", image: "images/2025-bird-is-the-word.jpg" },
  { title: "Creation", year: 2025, medium: "Collage", size: "9 x 12 in", note: "", image: "images/2025-creation.jpg" },
  { title: "Performance", year: 2025, medium: "Collage", size: "9 x 12 in", note: "", image: "images/2025-performance.jpg" },
  { title: "Collective", year: 2025, medium: "Oil and acrylic on canvas", size: "30 x 40 in", note: "", image: "images/2025-collective.jpg" },
  { title: "Pursuit of Discomfort", year: 2025, medium: "Oil", size: "10 x 10 in", note: "", image: "images/2025-pursuit-of-discomfort.jpg" },
  { title: "Neural Network", year: 2024, medium: "Acrylic", size: "18 x 24 in", note: "", image: "images/2024-neural-network.jpg" },
  { title: "Psyche", year: 2024, medium: "Acrylic and collage", size: "24 x 48 in", note: "", image: "images/2024-psyche.jpg" },
  { title: "Connection", year: 2024, medium: "Salvaged keyboards", size: "2.5 x 4.5 ft", note: "", image: "images/2024-connection.jpg" },
  { title: "AI Written Love Letter", year: 2024, medium: "Acrylic and collage", size: "24 x 30 in", note: "", image: "images/2024-ai-written-love-letter.jpg", more: ["images/2025-ai-written-love-letter-jp-licks.jpg"] },
  { title: "Collective Connection No. 1", year: 2024, medium: "Acrylic and collage", size: "34 x 42 in", note: "", image: "images/2024-collective-connection-no-1.jpg" },
  { title: "Collective Connection No. 2", year: 2024, medium: "Acrylic and collage", size: "45 x 48 in", note: "", image: "images/2024-collective-connection-no-2.jpg" },
  { title: "Décollage", year: 2024, medium: "Collage", size: "48 x 36 in", note: "", image: "images/2024-decollage.jpg" },
  { title: "Wires", year: 2024, medium: "Acrylic and collage", size: "24 x 30 in", note: "", image: "images/2024-wires.jpg" },
  { title: "Flora", year: 2024, medium: "Acrylic", size: "38 x 46 in", note: "", image: "images/2024-flora.jpg" },
  { title: "Return to Sender", year: 2024, medium: "Acrylic", size: "12 x 9 in", note: "", image: "images/2024-return-to-sender.jpg" },
  { title: "Eye of the Storm", year: 2024, medium: "Acrylic", size: "12 x 9 in", note: "", image: "images/2024-eye-of-the-storm.jpg" },
  { title: "Angel", year: 2024, medium: "Acrylic", size: "12 x 9 in", note: "", image: "images/2024-angel.jpg" },
  { title: "Tower", year: 2024, medium: "Acrylic", size: "12 x 9 in", note: "", image: "images/2024-tower.jpg" },
  { title: "Warf", year: 2024, medium: "Acrylic", size: "12 x 9 in", note: "", image: "images/2024-warf.jpg" },
];
