import { config } from './config.js';
import { writeHeader, writeSuccess } from './writer.js';
import { buildUrlSlug, getOutputDirectory } from './lib.js';
import { readUserInput, readUserInputInteger, readUserInputTags } from './input-capture.js';
import { writeContentToFile } from './fileWriter.js';

const getBookFormat = async () => {
	console.log('');
	console.log('--------------');
	console.log(' Enter Format');
	console.log('--------------');
	console.log(' 1. Hardcover');
	console.log(' 2. Paperback');
	console.log(' 3. eBook');
	console.log(' 4. Audiobook');
	console.log('');

	const choice = await readUserInputInteger('Format');

	switch (choice) {
		case 1:
			return 'Hardcover';

		case 2:
			return 'Paperback';

		case 3:
			return 'eBook';

		case 4:
			return 'Audiobook';

		default:
			throw new Error('Invalid Selection');
			break;
	}
};

export const buildBookNoteTemplate = async () => {
	writeHeader('Scaffolding Book Note');

	const title = await readUserInput('Title');
	const subtitle = await readUserInput('Subtitle');
	const author = await readUserInput('Author');
	const format = await getBookFormat();
	const coverImageUrl = await readUserInput('Cover Image URL');
	const rating = await readUserInputInteger('Rating');
	const dateFinished = await readUserInput('Date Finished');
	const urlSlug = await readUserInput(`Permalink`, buildUrlSlug(`${author}-${title}`));

	const categories = await readUserInputTags('Categories');

	let bookCategories = '';

	for (const category of categories) {
		if (bookCategories === '')
		{
			bookCategories = `  - ${category}`;
		}
		else
		{
			bookCategories = `${bookCategories}
  - ${category}`;
		}
	}

	const fullTitle = subtitle.length === 0 ? title : `${title}: ${subtitle}`;

	const scaffoldedTemplate = `---
title: "${title}"
subtitle: "${subtitle}"
fullTitle: "${fullTitle}"
author: "${author}"
format: ${format}
coverImage: "${coverImageUrl}"
rating: ${rating}
date: '${dateFinished}'
permalink: /books/${urlSlug}/index.html
categories:
${bookCategories}
purchaseLinks: [
  { title: '', url: '' }
]
---

`;

	const outputDirectory = getOutputDirectory();

	const outputFile =  `${outputDirectory}/${config.outputFolders.bookNote}/${urlSlug}.md`;

	await writeContentToFile(scaffoldedTemplate, null, outputFile);

	writeSuccess(`Book Note Scaffolded to ${outputFile}`);
};