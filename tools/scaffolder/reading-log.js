import { config } from './config.js';
import { readUserInput, readUserInputInteger, readUserInputTags } from './input-capture.js';
import { getDate, getLongDate } from './../shared/date.js';
import { Api } from './api.js';
import { writeHeader, writeSuccess } from './writer.js';
import { writeContentToFile } from './fileWriter.js';
import { getOutputDirectory } from './lib.js';

const getLinkMarkdown = (link) => {
	if (link.category.name === 'Podcasts') {
		return `- [${link.author}: ${link.title}](${link.url})`;
	}

	return `- [${link.title}](${link.url}) - *${link.author}*`;
};

const getReadingLogContentMarkdown = (data) => {
	let readingLogContent = '';

	for (const category of config.readingLogCategories) {
		const links = data.filter((d) => d.category.name === category);

		if (links.length > 0) {
			if (readingLogContent === '')
			{
				readingLogContent = `## ${category}
`;
			}
			else
			{
				readingLogContent = `${readingLogContent}

## ${category}
`;
			}

			for (const link of links) {
				readingLogContent = `${readingLogContent}
${getLinkMarkdown(link)}`;
			}

			readingLogContent = `${readingLogContent}

---`;
		}
	}

	return readingLogContent;
};

export const buildReadingLogTemplate = async () => {
	writeHeader('Scaffolding Reading Log');

	const readingLogIssue = await readUserInputInteger("Reading Log Issue Number");
	const songYouTubeId = await readUserInput("Song YouTube ID");
	const songArtist = await readUserInput("Artist");
	const songTitle = await readUserInput("Song Title");

	const [data, error] = await Api.Fetch(`link/reading-log/${readingLogIssue}`);

	if (error) {
		throw new Error(error);
	}

	const readingLogMarkdown = getReadingLogContentMarkdown(data);

	const scaffoldedTemplate = `---
title: 'Reading Log - ${getLongDate()} (#${readingLogIssue})'
description: "A list of links I've found interesting or worth reading over the last week or so."
date: '${getDate()}'
permalink: /reading-log/${readingLogIssue}/index.html
previous: ${readingLogIssue - 1}
tags:
  - Reading Log
---
Excerpt
<!-- excerpt -->

---

${readingLogMarkdown}

## A Song to Leave You With

### ${songArtist} - ${songTitle}

{% youTubeEmbed "${songYouTubeId}" "${songArtist} - ${songTitle}" %}
`;

	const outputDirectory = getOutputDirectory();

	const outputFile =  `${outputDirectory}/${config.outputFolders.readingLog}/${readingLogIssue}.md`;

	await writeContentToFile(scaffoldedTemplate, null, outputFile);

	writeSuccess(`Reading Log Scaffolded to ${outputFile}`);
};