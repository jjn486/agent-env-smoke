// slugify: lowercases, collapses each run of non [a-z0-9] characters into one '-', and trims leading/trailing '-'.
export function slugify(input) {
  return String(input).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
