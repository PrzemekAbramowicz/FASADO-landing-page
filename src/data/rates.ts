// Wartości demonstracyjne w zł/m². Pierwsza usługa obejmuje izolację.
export const rates = {
  jobs: [
    ["Kompleksowe ocieplenie", 210],
    ["Wykonanie elewacji bez ocieplenia", 125],
    ["Renowacja elewacji", 95],
    ["Malowanie elewacji", 42],
  ],
  materials: [
    ["Styropian biały", 0],
    ["Styropian grafitowy", 18],
    ["Wełna mineralna", 65],
  ],
  depth: [
    ["15 cm", 0],
    ["20 cm", 20],
    ["25 cm", 40],
  ],
  floors: [
    ["Jedna", 1],
    ["Dwie", 1.06],
    ["Trzy lub więcej", 1.15],
  ],
  margin: 0.1,
} as const;
