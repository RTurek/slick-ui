export function getFirstLetter(name?: string) {
  if (typeof name === 'string' && name.length > 0) {
    return name[0];
  }
  return '';
}

export function hasFullName(firstName?: string, lastName?: string) {
  return ((firstName && (typeof firstName === 'string') && firstName.length > 0
    && lastName && (typeof lastName === 'string') && lastName.length > 0)
    === true);
}
