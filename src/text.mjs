// Known defect for the smoke run: slugify keeps leading/trailing dashes and repeated dashes.
export function slugify(input) {
  return String(input).toLowerCase().replace(/[^a-z0-9]/g, '-');
}
