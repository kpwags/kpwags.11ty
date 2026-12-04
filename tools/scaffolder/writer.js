export const writeError = (errorMessage) => {
	console.log('');
	console.log('\x1b[31m-----------------ERROR------------------\x1b[0m');
	console.log('\x1b[31m ' + errorMessage + '\x1b[0m');
	console.log('\x1b[31m----------------------------------------\x1b[0m');
	console.log('');
};

export const writeHeader = (text) => {
	console.log('');
	console.log('----------------------------------------');
	console.log(` ${text}`);
	console.log('----------------------------------------');
	console.log('');
};

export const writeSuccess = (text) => {
	console.log('');
	console.log('\x1b[32m ' + text + '\x1b[0m');
	console.log('');
}