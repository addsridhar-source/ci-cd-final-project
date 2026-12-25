const add = require('./index');

test('adds two numbers correctly', () => {
    expect(add(10, 20)).toBe(30);
});
