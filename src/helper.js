export function checkheading(str) {
      return /^(\*)(\*)(.*)\*$/.test(str);
}
export function replaceheading(str) {
      return str.replace(/^(\*)(\*)|(\*)$/g,'')
}

export function hasDoubleStarBold(text) {
  const regex = /\*\*(.*?)\*\*/;
  return regex.test(text);
}
export function removeDoubleStarBold(text) {
  const regex = /\*\*(.*?)\*\*/g;
  return text.replace(regex, "$1");
}
