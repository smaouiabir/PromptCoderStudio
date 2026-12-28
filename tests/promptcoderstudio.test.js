// tests/promptcoderstudio.test.js
/**
 * Tests for PromptCoderStudio module
 */

const { PromptCoderStudio } = require('../src/promptcoderstudio');

describe('PromptCoderStudio', () => {
    let instance;

    beforeEach(() => {
        instance = new PromptCoderStudio({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});
