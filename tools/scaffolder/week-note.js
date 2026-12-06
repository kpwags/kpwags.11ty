import { config } from './config.js';
import { writeHeader, writeSuccess } from './writer.js';
import { getOutputDirectory } from './lib.js';
import { readUserInput, readUserInputInteger, readUserInputTags } from './input-capture.js';
import { writeContentToFile } from './fileWriter.js';
import { getDate } from './../shared/date.js';

export const buildWeekNoteTemplate = async () => {
	writeHeader('Scaffolding Week Note');

	const startMonth = await readUserInput("Start Month");
	const startDate = await readUserInputInteger("Start Date");
	const endMonth = await readUserInput("Start Month", startMonth);
	const endDate = await readUserInputInteger("Start Date");
	const issueNumber = await readUserInputInteger("Week Note Issue Number");

	const range = startMonth === endMonth
		? `${startMonth} ${startDate} - ${endDate}`
		: `${startMonth} ${startDate} - ${endMonth} ${endDate}`;

	const title = `Week Notes for ${range} (#${issueNumber})`;

	const tags = await readUserInputTags('Tags');

	let weekNoteTags = '';

	for (const tag of tags) {
		if (weekNoteTags === '')
		{
			weekNoteTags = `  - ${tag}`;
		}
		else
		{
			weekNoteTags = `${weekNoteTags}
  - ${tag}`;
		}
	}

	const scaffoldedTemplate = `---
title: "${title}"
description: "My week notes for the week of ${startMonth} ${startDate} through ${endMonth} ${endDate}."
date: '${getDate()}'
permalink: /week-note/${issueNumber}/index.html
previous: ${issueNumber - 1}
tags:
${weekNoteTags}
---
Excerpt
<!-- excerpt -->

`;
	const outputDirectory = getOutputDirectory();

	const outputFile =  `${outputDirectory}/${config.outputFolders.weekNote}/${issueNumber}.md`;
	
	await writeContentToFile(scaffoldedTemplate, null, outputFile);

	writeSuccess(`Week Note Scaffolded to ${outputFile}`);
};