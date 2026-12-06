import os from 'node:os';
import { config } from './config.js';

export const buildUrlSlug = (title) => {
	return title
		.toLowerCase()
		.replaceAll(' ', '-')
		.replace(/[^0-9a-z-]/gi, '')
		.replaceAll('--', '-');
};

export const getOutputDirectory = () => {
	const outputDirectory = os.platform() === 'darwin'
		? config.outputDirectory.mac
		: config.outputDirectory.linux;

	return outputDirectory;
}

export const getFilenamePrefix = (d = null) => {
	const today = d ?? new Date();

	return `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`;
};