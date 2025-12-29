export function formatJSON(input: string) {
  try {
    return JSON.stringify(JSON.parse(input), null, 2);
  } catch {
    return null; // returning null means invalid JSON
  }
}
