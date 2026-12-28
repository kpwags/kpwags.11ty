import readline from 'readline';
import { formatDate } from './../shared/date.js';

const readLineAsync = (rl, prompt) => {
	return new Promise((resolve) => {
		rl.question(prompt, (answer) => {
			resolve(answer);
		});
	});
};

export const readInput = async (prompt) => {
	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout
	});

	if (!prompt.endsWith(': ')) {
		prompt = ` ${prompt}: `;1
	}

	try {
		const response = await readLineAsync(rl, prompt);


		rl.close();

		return response;
	} finally {
	}
}

export const readUserInput = async (prompt, defaultValue = '') => {
	let response = defaultValue
		? await readInput(` ${prompt} (${defaultValue}): `) 
		: await readInput(` ${prompt}: `);

	if (response.trim() === '') {
		response = defaultValue;
	}

	return response;
};

export const readUserInputInteger = async (prompt, defaultValue = null) => {
	const response = await readInput(prompt);

	let value;
	if (response.trim() === '' && defaultValue !== null) {
		value = defaultValue;
	} else {
		value = parseInt(response);
	}

	if (Number.isNaN(value))
	{
		throw new Error('Invalid Input');
	}

	return value;
};

export const readUserInputBoolean = async (prompt, defaultValue = 'no') => {
	let response = await readInput(`${prompt} (${defaultValue}): `);

	if (response.trim() === '') {
		response = defaultValue;
	}

	return response.toLowerCase() === 'yes';
};

export const readUserInputDate = async (prompt, defaultValue = 'today') => {
	const date = defaultValue === 'today' ? new Date() : new Date(defaultValue);

	let response = await readInput(` ${prompt} (${formatDate(date)}): `);

	const dateArr = (response.trim() === '' ? formatDate(date) : response).split('-');

	const hour = response.trim() === '' ? date.getHours() : 0;
	const minute = response.trim() === '' ? date.getMinutes() : 0;
	const second = response.trim() === '' ? date.getSeconds() : 0;

	return new Date(dateArr[0], parseInt(dateArr[1]) - 1, dateArr[2], hour, minute, second);
};

export const readUserInputTags = async (prompt) => {
	const response = await readInput(` ${prompt} (Separate By Commas): `);

	if (response.trim() === '') {
		return '';
	}

	return response
		.split(',')
		.map((i) => i.trim());
};

