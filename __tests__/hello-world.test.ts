import { helloWorld } from 'hello-world/hello-world';

describe('hello world', () => {
    it('should return "hello, world!"', () => {
        expect(helloWorld()).toBe('hello, world!');
    });
});
