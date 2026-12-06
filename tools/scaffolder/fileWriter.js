import fs from 'node:fs';

export const writeContentToFile = async (content, outputFolder, outputFile) => {
	if (fs.existsSync(outputFile)) {
		throw new Error('Output file already exists.');
	}

	if (outputFolder !== null && !fs.existsSync(outputFolder)) {
		fs.mkdirSync(outputFolder);
	}

	await fs.writeFileSync(outputFile, content, { flag: 'w+' });
};