import { config } from './config.js';
import { readUserInputInteger } from './input-capture.js';
import { formatDate, getDate, isDateBetween } from './../shared/date.js';
import { Api } from './api.js';
import { writeHeader, writeSuccess } from './writer.js';
import { writeContentToFile } from './fileWriter.js';
import { getOutputDirectory } from './lib.js';

const getBooks = async (year) => {
	const [data, error] = await Api.Fetch(`book`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((b) => isDateBetween(`${year}-01-01`, `${year}-12-31`, b.dateCompleted))];
};

const buildMarkdownForBooks = (books) => {
	let markdown = '';

	for (const book of books) {
			markdown = `${markdown}
<media-box
	title="${book.fullTitle}"
	author="${book.author}"
	link="${book.link}"
	image="${book.coverImageUrl}"
	platform="${book.formats[0].name}"
	rating="${book.rating}"
>
	${book.thoughts}
</media-box>
`;
	}

	return markdown.trim();
};

const buildBookMarkdown = async (year) => {
	const books = await getBooks(year);

	const markdown = `---
title: "Books I Read in ${year}"
description: "Looking back at all the books I read in ${year}."
date: '${getDate()}'
permalink: /posts/${new Date().getFullYear()}/books-i-read-in-${year}/index.html
tags:
  - Books
  - Media
  - Reading
---
EXCERPT GOES HERE
<!-- excerpt -->

## My Favorites

{% renderTemplate "webc" %}
${buildMarkdownForBooks(books.filter((b) => b.rating === 5))}
{% endrenderTemplate %}

## I Enjoyed

{% renderTemplate "webc" %}
${buildMarkdownForBooks(books.filter((b) => b.rating === 4 || b.rating === 3))}
{% endrenderTemplate %}

## Meh

{% renderTemplate "webc" %}
${buildMarkdownForBooks(books.filter((b) => b.rating < 3))}
{% endrenderTemplate %}
`;

	const outputDirectory = getOutputDirectory();

	const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${formatDate(new Date())}-books-i-read-in-${year}.md`;

	await writeContentToFile(markdown, null, outputFile);

	writeSuccess(`Book Media Recap for ${year} Scaffolded to ${outputFile}`);
};

const getMovies = async (year) => {
	const [data, error] = await Api.Fetch(`movie`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((m) => isDateBetween(`${year}-01-01`, `${year}-12-31`, m.dateWatched) && m.statusId === 3)]
};

const buildMarkdownForMovies = (movies) => {
	let markdown = '';

	for (const movie of movies) {
			markdown = `${markdown}
<media-box
	title="${movie.title}"
	link="${movie.imdbLink}"
	image="${movie.posterImageUrl}"
	rating="${movie.rating}"
>
	${movie.thoughts}
</media-box>
`;
	}

	return markdown.trim();
};

const buildMovieMarkdown = async (year) => {
	const movies = await getMovies(year);

	const markdown = `---
title: "Movies I Watched in ${year}"
description: "Looking back at all the movies I watched in ${year}."
date: '${getDate()}'
permalink: /posts/${new Date().getFullYear()}/movies-i-watched-in-${year}/index.html
tags:
  - Movies
  - Media
---
EXCERPT GOES HERE
<!-- excerpt -->

## My Favorites

{% renderTemplate "webc" %}
${buildMarkdownForMovies(movies.filter((m) => m.rating === 5))}
{% endrenderTemplate %}

## I Enjoyed

{% renderTemplate "webc" %}
${buildMarkdownForMovies(movies.filter((m) => m.rating === 4 || m.rating === 3))}
{% endrenderTemplate %}

## Meh

{% renderTemplate "webc" %}
${buildMarkdownForMovies(movies.filter((m) => m.rating < 3))}
{% endrenderTemplate %}
`;

	const outputDirectory = getOutputDirectory();

	const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${formatDate(new Date())}-movies-i-watched-in-${year}.md`;

	await writeContentToFile(markdown, null, outputFile);

	writeSuccess(`Movie Media Recap for ${year} Scaffolded to ${outputFile}`);
};

const getVideoGames = async (year) => {
	const [data, error] = await Api.Fetch(`video-game`);

	if (error) {
		throw new Error(error);
	}

	return [...data.filter((g) => 
		(
			isDateBetween(`${year}-01-01`, `${year}-12-31`, g.dateStarted)
			|| isDateBetween(`${year}-01-01`, `${year}-12-31`, g.dateCompleted)
		) && g.videoGameStatusId === 3)]
};

const buildMarkdownForGames = (games) => {
	let markdown = '';

	for (const game of games) {
			markdown = `${markdown}
<media-box
	title="${game.title}"
	link="${game.link}"
	image="${game.coverImageUrl}"
	platform="${game.systems[0].name.toLowerCase()}"
	rating="${game.rating}"
>
	${game.thoughts}
</media-box>
`;
	}

	return markdown.trim();
};

const buildGamesMarkdown = async (year) => {
	const games = await getVideoGames(year);

	const markdown = `---
title: "Video Games I Played in ${year}"
description: "Looking back at all the video games I played in 2025."
date: '${getDate()}'
permalink: /posts/${new Date().getFullYear()}/video-games-i-played-in-${year}/index.html
tags:
  - Video Games
  - Media
  - Gaming
---
EXCERPT GOES HERE
<!-- excerpt -->

{% renderTemplate "webc" %}
${buildMarkdownForGames(games)}
{% endrenderTemplate %}
`;

	const outputDirectory = getOutputDirectory();

	const outputFolder = `${outputDirectory}/${config.outputFolders.blog}/${new Date().getFullYear()}`;
	const outputFile =  `${outputFolder}/${formatDate(new Date())}-video-games-i-played-in-${year}.md`;

	await writeContentToFile(markdown, null, outputFile);

	writeSuccess(`Video Game Media Recap for ${year} Scaffolded to ${outputFile}`);
};

export const buildMediaRecap = async (mode) => {
	writeHeader('Scaffolding Yearly Media Recap');

	const year = new Date().getFullYear() - 1;

	const enteredYear = await readUserInputInteger(`Year (${year})`, year);

	switch (mode) {
		case 'book':
			await buildBookMarkdown(enteredYear);
			break;

		case 'movie':
			await buildMovieMarkdown(enteredYear);
			break;

		case 'game':
			await buildGamesMarkdown(enteredYear);
			break;

		default:
			throw new Error('Invalid Recap Mode');
	}
};
