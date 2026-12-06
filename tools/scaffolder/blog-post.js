import { config } from './config.js';
import { writeHeader, writeSuccess } from './writer.js';
import { buildUrlSlug, getOutputDirectory } from './lib.js';
import { readUserInput, readUserInputTags, readUserInputBoolean, readUserInputDate } from './input-capture.js';
import { writeContentToFile } from './fileWriter.js';
import { formatDate, getDate } from './../shared/date.js';

const getAdditionalPromptResponse = async (prompt) => {
	switch (prompt.promptType) {
		case 'bool':
			return await readUserInputBoolean(` ${prompt.prompt}`, prompt.defaultValue);

		default:
			throw new Error(`Invalid Prompt Type (${prompt.promptType})`);
	}
};

export const buildBlogPostTemplate = async () => {
	writeHeader('Scaffolding Blog Post');

	const title = await readUserInput('Title');
	const subtitle = await readUserInput('Subtitle');
	const description = await readUserInput('Description');
	const date = await readUserInputDate('Date');

	const urlSlug = await readUserInput('Permalink', buildUrlSlug(title));

	let additionalPrompts = '';

	for await (const prompt  of config.prompts.blog) {
		const response = await getAdditionalPromptResponse(prompt);

		if (additionalPrompts === '')
		{
			additionalPrompts = `${prompt.propertyName}: ${response}`;
		}
		else
		{
			additionalPrompts = `${additionalPrompts}
${prompt.propertyName}: ${response}`;
		}
	}

	const tags = await readUserInputTags('Tags');

	let blogTags = '';

	for (const tag of tags) {
		if (blogTags === '')
		{
			blogTags = `  - ${tag}`;
		}
		else
		{
			blogTags = `${blogTags}
  - ${tag}`;
		}
	}

	const scaffoldedTemplate = `---
title: "${title}"
subtitle: "${subtitle}"
description: "${description}"
date: '${getDate(date)}'
permalink: /posts/${new Date(date).getFullYear()}/${urlSlug}/index.html
${additionalPrompts}
tags:
${blogTags}
---
Excerpt
<!-- excerpt -->

`;
	const outputDirectory = getOutputDirectory();

	const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${formatDate(date)}-${urlSlug}.md`;

	await writeContentToFile(scaffoldedTemplate, outputFolder, outputFile);

	writeSuccess(`Blog Post Scaffolded to ${outputFile}`);
};