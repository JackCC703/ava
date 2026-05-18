import {expectType} from 'tsd';

import type {ExecutionContext, SetupMacro} from '../../entrypoints/main.js';
import test from '../../entrypoints/main.js';

test.setup(t => {
	expectType<unknown>(t.context);
	return () => {};
});

test.setup('async setup with teardown', async t => {
	expectType<unknown>(t.context);
	return async () => {};
});

test.setupEach((t, input: string) => {
	expectType<string>(input);
	t.context = input;
	return () => {};
}, 'value');

test.setup.skip(() => () => {});
test.setupEach.skip('skipped setupEach', () => () => {});

test.serial.setup(() => () => {});
test.serial.setupEach(() => () => {});

const setupWithMacro = test.macro((t, input: string) => {
	expectType<string>(input);
	t.context = input;
	return () => {};
});

test.setup(setupWithMacro, 'value');

const setupMacro: SetupMacro<[string]> = {
	exec(t: ExecutionContext, input) {
		expectType<string>(input);
		t.context = input;
		return () => {};
	},
	title(_providedTitle, input) {
		expectType<string>(input);
		return 'setup title';
	},
};

test.setup(setupMacro, 'value');
