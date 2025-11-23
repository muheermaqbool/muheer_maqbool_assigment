export function extractVariables(text) {
  const regex = /{{\s*([\w$]+)\s*}}/g;
  const vars = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    vars.push(match[1]);
  }

  return Array.from(new Set(vars)); // remove duplicates
}