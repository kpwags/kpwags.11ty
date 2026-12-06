import { config } from './config.js';
import { writeHeader, writeSuccess } from './writer.js';
import { buildUrlSlug, getOutputDirectory, getFilenamePrefix } from './lib.js';
import { readUserInput, readUserInputTags } from './input-capture.js';
import { writeContentToFile } from './fileWriter.js';
import { getDate } from './../shared/date.js';

export const buildBlogNotePostTemplate = async () => {
	writeHeader('Scaffolding Note');

	const title = await readUserInput('Title');
	const link = await readUserInput('Link');
	const author = await readUserInput('Author');
	const urlSlug = await readUserInput('Permalink', buildUrlSlug(title));
	const tags = await readUserInputTags('Tags');

	let noteTags = '';

	for (const tag of tags) {
		if (noteTags === '')
		{
			noteTags = `  - ${tag}`;
		}
		else
		{
			noteTags = `${noteTags}
  - ${tag}`;
		}
	}

	const scaffoldedTemplate = `---
title: "${title}"
date: '${getDate()}'
permalink: /notes/${urlSlug}/index.html
link: ${link}
author: ${author}
tags:
${noteTags}
  - ${author}
---
`;
	const outputDirectory = getOutputDirectory();

	const outputFolder = `${outputDirectory}/${config.outputFolders.note}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${getFilenamePrefix()}-${urlSlug}.md`;

	await writeContentToFile(scaffoldedTemplate, outputFolder, outputFile);

	writeSuccess(`Blog Note Scaffolded to ${outputFile}`);
};