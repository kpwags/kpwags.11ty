import { readUserInput, readUserInputInteger, readUserInputTags } from './input-capture.js';

import { writeHeader } from './writer.js';
import { formatDate, getDate, isDateBetween } from './../shared/date.js';
import { Api } from './api.js';

const convertMonthToNumber = (month) => {
	switch (month.toLowerCase()) {
		case 'january':
			return '01';

		case 'february':
			return '02';

		case 'march':
			return '03';

		case 'april':
			return '04';

		case 'may':
			return '05s';

		case 'june':
			return '06';

		case 'july':
			return '07';

		case 'august':
			return '08';

		case 'september':
			return '09';

		case 'october':
			return '10';

		case 'november':
			return '11';

		case 'december':
			return '12';
	}
};

const getEndDate = (month, year) => {
	switch (month.toLowerCase()) {
		case 'january':
		case 'march':
		case 'may':
		case 'july':
		case 'august':
		case 'october':
		case 'december':
			return '31';

		case 'april':
		case 'june':
		case 'september':
		case 'november':
			return '30';

		case 'february':
			return year % 4 === 0 ? '29' : '28';
	}
};

const getStartAndEndDateFromMonthAndYear = (month, year) => {
	const monthNumber = convertMonthToNumber(month);
	const endDate = getEndDate(month, year);

	return {
		start: `${year}-${monthNumber}-01`,
		end: `${year}-${monthNumber}-${endDate}`,
	}
};

const getBooks = async (dateRange) => {
	const [data, error] = await Api.Fetch(`book`);

	if (error) {
		throw new Error(error);
	}

	const finishedBooks = [...data.filter((b) => isDateBetween(dateRange.start, dateRange.end, b.dateCompleted))];

	const finishedIds = finishedBooks.map((b) => b.bookId);

	const startedBooks = [...data.filter((b) => isDateBetween(dateRange.start, dateRange.end, b.dateStarted) && !finishedIds.includes(b.bookId) && b.bookStatusId !== 4)];

	const abandonedBooks = [...data.filter((b) => isDateBetween(dateRange.start, dateRange.end, b.dateStarted) && !finishedIds.includes(b.bookId) && b.bookStatusId === 4)];

	return {
		started: startedBooks,
		finished: finishedBooks,
		abandoned: abandonedBooks,
	};
};

const getMonthMedia = async (month, year) => {
	const dateRange = getStartAndEndDateFromMonthAndYear(month, year);

	const books = await getBooks(dateRange);

	return {
		books,
	};
};

export const generateMonthlyCheckInTemplate = async () => {
	writeHeader('Scaffolding Monthly Check-In Blog Post');

	const month = await readUserInput('Month');
	const year = await readUserInputInteger('Year');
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

	const urlSlug = `${month.toLowerCase()}-${year}-check-in`;

	const data = await getMonthMedia(month, year);

	let books = '';
	for (const book of data.books.finished) {
		if (books === '')
		{
			books = `		<li>Finished [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
		else
		{
			books = `${books}
		<li>Finished [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
	}

	for (const book of data.books.started) {
		if (books === '')
		{
			books = `		<li>Started [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
		else
		{
			books = `${books}
		<li>Started [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
	}

	for (const book of data.books.abandoned) {
		if (books === '')
		{
			books = `		<li>Did not finish [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
		else
		{
			books = `${books}
		<li>Did not finish [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
		}
	}

	const scaffoldedTemplate = `---
title: "${month} ${year} Check-In"
description: "Looking back at my ${month} ${year}"
date: '${getDate()}'
permalink: /posts/${new Date().getFullYear()}/${urlSlug}/index.html
rss_only: false
pinned: false
spoilers: false
tags:
  - Monthly Check-In
${blogTags}
---
Excerpt
<!-- excerpt -->

{% renderTemplate "webc" %}
<monthly-roundup runs="0" milesran="0" walks="0" mileswalked="0" lifts="0" volumelifted="0" bikes="0" milesrode="0" gaming="true" tv="true" movies="true" music="true">
	<ul slot="books-read">
${books}
	</ul>

	<ul slot="reading-logs">
		<li>[ (#)](/reading-log/200/)</li>
	</ul>

	<ul slot="week-notes">
		<li>[ (#)](/week-note/120/)</li>
	</ul>

	<ul slot="blogging">
		<li>[TITLE](LINK)</li>
	</ul>

	<ul slot="gaming">
		<li>Continued [TITLE](LINK)</li>
	</ul>

	<ul slot="tv">
		<li>Continued [TITLE](LINK)</li>
	</ul>

	<ul slot="movies">
		<li>[TITLE](LINK)</li>
	</ul>

	<ul slot="music">
		<li>[TITLE](LINK)</li>
	</ul>
</monthly-roundup>
{% endrenderTemplate %}
`;

console.log(scaffoldedTemplate);

	// const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	// const outputFile =  `${outputFolder}/${getFilenamePrefix()}-${urlSlug}.md`;

	// if (fs.existsSync(outputFile)) {
	// 	throw new Error('Output file already exists.');
	// }

	// if (!fs.existsSync(outputFolder)) {
	// 	fs.mkdirSync(outputFolder);
	// }

	// await fs.writeFileSync(outputFile, scaffoldedTemplate, { flag: 'w+' });

	// writeSuccess(`Monthly Check-In Blog Post Scaffolded to ${outputFile}`);
};