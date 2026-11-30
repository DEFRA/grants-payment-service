import { convictArrayAllowEmpty } from '#~/common/helpers/convict/array-allow-empty.js'

describe('#convictArrayAllowEmpty', () => {
  test('when coercing empty string, should return empty array', () => {
    expect(convictArrayAllowEmpty.coerce('')).toEqual([])
  })

  test('when coercing empty string (only whitespace), should return empty array', () => {
    expect(convictArrayAllowEmpty.coerce('   ')).toEqual([])
  })

  test('when coercing comma-separated string, should return array of trimmed values', () => {
    expect(convictArrayAllowEmpty.coerce('PA3,PA4,PA5')).toEqual([
      'PA3',
      'PA4',
      'PA5'
    ])
  })

  test('when coercing comma-separated string with spaces, should return array of trimmed values', () => {
    expect(convictArrayAllowEmpty.coerce('1, 2,3')).toEqual(['1', '2', '3'])
  })

  test('when coercing a non-string value, throw TypeError', () => {
    expect(() => convictArrayAllowEmpty.coerce([1, 2, 3])).toThrow(TypeError)
  })

  test('when coercing single value string, should return array with single value', () => {
    expect(convictArrayAllowEmpty.coerce('PA3')).toEqual(['PA3'])
  })

  test('when validating array, validate successfully', () => {
    expect(() => convictArrayAllowEmpty.validate(['PA3'])).not.toThrow()
  })

  test('when validating non-array, should throw TypeError', () => {
    expect(() => convictArrayAllowEmpty.validate('not an array')).toThrow(
      TypeError
    )
  })
})
