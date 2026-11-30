export const convictArrayAllowEmpty = {
  name: 'array-allow-empty',
  validate: function (val) {
    if (!Array.isArray(val)) {
      throw new TypeError('must be an array')
    }
  },
  coerce: function (val) {
    if (typeof val !== 'string') {
      throw new TypeError('Provided value must be a comma-separated string')
    }
    if (val.trim() === '') {
      return []
    }
    return val.split(',').map((v) => v.trim())
  }
}
