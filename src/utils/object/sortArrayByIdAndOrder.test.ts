import { sortArrayByIdAndOrder } from './sortArrayByIdAndOrder';

const originalObject = [
  {
    id: 1,
    order: 0,
  },
  {
    id: 2,
    order: 1,
  },
  {
    id: 3,
    order: 2,
  },
  {
    id: 4,
    order: 3,
  },
  {
    id: 5,
    order: 4,
  },
];

describe('sortArrayByIdAndOrder.test', () => {
  test('it should return same list when already sorted', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 1, order: 0 });

    expect(result).toEqual(originalObject);
  });
  test('it should return sorted list when appropiate params are passed', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 1, order: 1 });

    expect(result[0]).toEqual({ id: 2, order: 0 });
    expect(result[1]).toEqual({ id: 1, order: 1 });
  });
  test('it should shift items between when sorting up', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 2, order: 3 });

    expect(result[1]).toEqual({ id: 3, order: 1 });
    expect(result[2]).toEqual({ id: 4, order: 2 });
    expect(result[3]).toEqual({ id: 2, order: 3 });
  });
  test('it should shift items between when sorting down', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 4, order: 1 });

    expect(result[1]).toEqual({ id: 4, order: 1 });
    expect(result[2]).toEqual({ id: 2, order: 2 });
    expect(result[3]).toEqual({ id: 3, order: 3 });
  });
  test('it should return original data when shifting out of scope', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 1, order: 10 });

    expect(result).toEqual(originalObject);
  });
  test('it should return original data when there is no order change', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 1, order: 0 });

    expect(result).toEqual(originalObject);
  });
  test('it should return original data when id doesnt exist', () => {
    const result = sortArrayByIdAndOrder({ data: originalObject, id: 10, order: 2 });

    expect(result).toEqual(originalObject);
  });
});
