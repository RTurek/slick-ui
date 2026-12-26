export function getFirstLetter(name = '') {
  return name.charAt(0);
}

export function hasFullName(firstName?: string, lastName?: string) {
  return Boolean(firstName && lastName);
}
