import { config } from './config.js';
import { readUserInput, readUserInputInteger, readUserInputTags } from './input-capture.js';
import { writeHeader, writeSuccess } from './writer.js';
import { formatDate, getDate, isDateBetween } from './../shared/date.js';
import { Api } from './api.js';
import { writeContentToFile } from './fileWriter.js';
import { getOutputDirectory, getFilenamePrefix } from './lib.js';
import RSSParser from "rss-parser";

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

const getMovies = async (dateRange) => {
	const [data, error] = await Api.Fetch(`movie`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((m) => isDateBetween(dateRange.start, dateRange.end, m.dateWatched) && m.statusId === 3)]
};

const getMusic = async (dateRange) => {
	const [data, error] = await Api.Fetch(`music`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((m) => isDateBetween(dateRange.start, dateRange.end, m.datePurchased))]
};

const getTv = async (dateRange) => {
	const [data, error] = await Api.Fetch(`tv`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((t) => t.statusId === 3)]
};

const getVideoGames = async (dateRange) => {
	const [data, error] = await Api.Fetch(`video-game`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((g) => g.videoGameStatusId === 2)]
};

const getReadingLogs = async(month) => {
	const [data, error] = await Api.Fetch(`https://kpwags.com/rss/readinglog_feed.json`);

	if (error) {
		throw new Error(error);
	}

	const readingLogs = [];
	let misses = 0;

	for (const post of data.items) {
		if (post.title.toLowerCase().includes(month.toLowerCase())) {
			readingLogs.push({
				title: post.title.replaceAll('Reading Log - ', ''),
				link: post.url.replaceAll('https://kpwags.com', ''),
			});
		} else {
			misses += 1;
		}

		if (misses >= 3) {
			break;
		}
	}

	return readingLogs;
};

const getWeekNotes = async(month) => {
	const [data, error] = await Api.Fetch(`https://kpwags.com/rss/weeknotes_feed.json`);

	if (error) {
		throw new Error(error);
	}

	const weekNotes = [];
	let misses = 0;

	for (const post of data.items) {
		if (post.title.toLowerCase().includes(month.toLowerCase())) {
			weekNotes.push({
				title: post.title.replaceAll('Week Notes for ', ''),
				link: post.url.replaceAll('https://kpwags.com', ''),
			});
		} else {
			misses += 1;
		}

		if (misses >= 3) {
			break;
		}
	}

	return weekNotes;
};

const getBlogPosts = async(month, year) => {
  const feed = await new RSSParser().parseURL('https://kpwags.com/rss/blogposts_feed.xml');

  const monthPosts = feed.items.filter((i) => i.pubDate.includes(`${month.substring(0, 3)} ${year}`));

  const blogPosts = [];

  monthPosts.forEach(item => {
      blogPosts.push({
				title: item.title,
				link: item.link,
			});
  });

	return blogPosts;
};

const getMonthMedia = async (month, year) => {
	const dateRange = getStartAndEndDateFromMonthAndYear(month, year);

	const books = await getBooks(dateRange);
	const movies = await getMovies(dateRange);
	const music = await getMusic(dateRange);
	const tv = await getTv(dateRange);
	const videoGames = await getVideoGames(dateRange);

	const readingLogs = await getReadingLogs(month);
	const weekNotes = await getWeekNotes(month);
	const blogPosts = await getBlogPosts(month, year);

	return {
		books,
		movies,
		music,
		tv,
		videoGames,
		readingLogs: readingLogs.reverse(),
		weekNotes: weekNotes.reverse(),
		blogPosts: blogPosts.reverse(),
	};
};

const getBooksHtml = (books) => {
	let booksHtml = '<ul slot="books-read">';

	for (const book of books.finished) {
		booksHtml = `${booksHtml}
		<li>Finished [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
	}

	for (const book of books.started) {
		booksHtml = `${booksHtml}
		<li>Started [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
	}

	for (const book of books.abandoned) {
		booksHtml = `${booksHtml}
		<li>Did not finish [${book.fullTitle}](${book.link}) by ${book.author}</li>`;
	}

	booksHtml = `${booksHtml}
	</ul>`

	return booksHtml;
};

const getMovieHtml = (movies) => {
	let moviesHtml = '<ul slot="movies">';

	for (const movie of movies) {
		moviesHtml = `${moviesHtml}
		<li>[${movie.title}](${movie.imdbLink})</li>`;
	}

	moviesHtml = `${moviesHtml}
	</ul>`

	return moviesHtml;
};

const getTvHtml = (tv) => {
	let tvHtml = '<ul slot="tv">';

	for (const show of tv) {
		tvHtml = `${tvHtml}
		<li>Continued [${show.title}](${show.imdbLink})</li>`;
	}

	tvHtml = `${tvHtml}
	</ul>`

	return tvHtml;
};

const getMusicHtml = (music) => {
	let musicHtml = '<ul slot="music">';

	for (const album of music) {
		musicHtml = `${musicHtml}
		<li>${album.artist} - ${album.title}</li>`;
	}

	musicHtml = `${musicHtml}
	</ul>`

	return musicHtml;
};

const getVideoGamesHtml = (games) => {
	let gamesHtml = '<ul slot="gaming">';

	for (const game of games) {
		gamesHtml = `${gamesHtml}
		<li>Continued [${game.title}](${game.link})</li>`;
	}

	gamesHtml = `${gamesHtml}
	</ul>`

	return gamesHtml;
};

const getReadingLogHtml = (readingLogs) => {
	let readingLogHtml = '<ul slot="reading-logs">';

	for (const readingLog of readingLogs) {
		readingLogHtml = `${readingLogHtml}
		<li>[${readingLog.title}](${readingLog.link})</li>`;
	}

	readingLogHtml = `${readingLogHtml}
	</ul>`

	return readingLogHtml;
};

const getWeekNotesHtml = (weekNotes) => {
	let weekNoteHtml = '<ul slot="week-notes">';

	for (const weekNote of weekNotes) {
		weekNoteHtml = `${weekNoteHtml}
		<li>[${weekNote.title}](${weekNote.link})</li>`;
	}

	weekNoteHtml = `${weekNoteHtml}
	</ul>`

	return weekNoteHtml;
};

const getBlogPostHtml = (posts) => {
	let blogPostHtml = '<ul slot="blogging">';

	for (const post of posts) {
		blogPostHtml = `${blogPostHtml}
		<li>[${post.title}](${post.link})</li>`;
	}

	blogPostHtml = `${blogPostHtml}
	</ul>`

	return blogPostHtml;
};

export const buildMonthlyCheckInTemplate = async () => {
	writeHeader('Scaffolding Monthly Check-In Blog Post');

	const monthAndYear = await readUserInput('Month & Year');
	const tags = await readUserInputTags('Tags');

	const month = monthAndYear.split(' ')[0];
	const year = monthAndYear.split(' ')[1];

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

	const booksHtml = getBooksHtml(data.books);	
	const moviesHtml = data.movies.length > 0 ? getMovieHtml(data.movies) : '';
	const musicHtml = data.music.length > 0 ? getMusicHtml(data.music) : '';
	const tvHtml = data.tv.length > 0 ? getTvHtml(data.tv) : '';
	const gamesHtml = data.videoGames.length > 0 ? getVideoGamesHtml(data.videoGames) : '';
	const readingLogHtml = getReadingLogHtml(data.readingLogs);
	const weekNoteHtml = getWeekNotesHtml(data.weekNotes);
	const blogPostHtml = getBlogPostHtml(data.blogPosts);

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
<monthly-roundup runs="0" milesran="0" walks="0" mileswalked="0" lifts="0" volumelifted="0" bikes="0" milesrode="0" ${data.tv.length > 0 ? 'tv="true"' : ''} ${data.videoGames.length > 0 ? 'gaming="true"' : ''} ${data.movies.length > 0 ? 'movies="true"' : ''} ${data.music.length > 0 ? 'music="true"' : ''}>
	${booksHtml}

	${readingLogHtml}

	${weekNoteHtml}

	${blogPostHtml}

	${gamesHtml}

	${tvHtml}

	${moviesHtml}

	${musicHtml}
</monthly-roundup>
{% endrenderTemplate %}
`;

	const outputDirectory = getOutputDirectory();
	const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${getFilenamePrefix()}-${urlSlug}.md`;

	await writeContentToFile(scaffoldedTemplate, outputFolder, outputFile);

	writeSuccess(`Monthly Check-In Blog Post Scaffolded to ${outputFile}`);
};