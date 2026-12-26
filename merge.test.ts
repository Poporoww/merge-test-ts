import {merge} from "./merge";

test('merge three arrays with same length', () => { 
    const collection_1 = [1, 5, 9];
    const collection_2 = [2, 3, 7];
    const collection_3 = [8, 6, 4];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
});

test('2. merge three arrays with different length', () => { 
    const collection_1 = [1, 5, 9];
    const collection_2 = [3, 7];
    const collection_3 = [8, 6, 4, 2];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
});

test('3. merge at least one empty array', () => { 
    // empty 3
    expect(merge([], [], [])).toEqual([]);
    // empty 1
    expect(merge([1, 4], [2], [])).toEqual([1, 2, 4]);
    expect(merge([3], [5, 9], [])).toEqual([3, 5, 9]);
    expect(merge([], [1, 4, 9], [5, 2])).toEqual([1, 2, 4, 5, 9]);
    // empty 2
    expect(merge([], [], [8, 2])).toEqual([2, 8]);
    expect(merge([], [3, 7], [])).toEqual([3, 7]);
    expect(merge([1, 4, 5], [], [])).toEqual([1, 4, 5]);
});

test('4. dupplicate values in the same and different array', () => { 
    const collection_1 = [1, 1, 2];
    const collection_2 = [2, 2, 2, 3, 5, 8];
    const collection_3 = [9, 8, 8, 6, 1];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
        1, 1, 1, 2, 2, 2, 2, 3, 5, 6, 8, 8, 8, 9
    ]);
});

test('5. having zeros and negatives in array', () => { 
    const collection_1 = [0, 5, 7];
    const collection_2 = [-10, -2, 1, 4, 8];
    const collection_3 = [12, 9, 3, 2, -5];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
        -10, -5, -2, 0, 1, 2, 3, 4, 5, 7, 8, 9, 12
    ]);
});
