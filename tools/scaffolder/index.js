import { config } from './config.js';
import { buildBlogPostTemplate } from './blog-post.js';
import { buildWeekNoteTemplate } from './week-note.js';
import { buildBlogNotePostTemplate } from './blog-note.js';
import { buildBookNoteTemplate } from './book-note.js';
import { buildReadingLogTemplate } from './reading-log.js';
import { buildMonthlyCheckInTemplate } from './monthly-check-in.js';	
import { readUserInputInteger } from './input-capture.js';
import { writeError } from './writer.js';

const scaffold = async () => {
	console.log('');
	console.log('----------------------------------------');
	console.log(` kpwags.com Scaffolder (v${config.build})`);
	console.log('----------------------------------------');
	console.log('');
	console.log('----------------------------------------');
	console.log(' Enter Item Type');
	console.log('----------------------------------------');
	console.log(' 1. Blog Post');
	console.log(' 2. Note');
	console.log(' 3. Reading Log');
	console.log(' 4. Week Note');
	console.log(' 5. Book Note');
	console.log(' 6. Monhly Check-In');
	console.log('');

	try {
		const choice = await readUserInputInteger('Type');

		switch (choice) {
			case 1:
				await buildBlogPostTemplate();
				break;

			case 2:
				await buildBlogNotePostTemplate();
				break;

			case 3:
				await buildReadingLogTemplate();
				break;

			case 4:
				await buildWeekNoteTemplate();
				break;

			case 5:
				await buildBookNoteTemplate();
				break;

			case 6:
				await buildMonthlyCheckInTemplate();
				break;

			default:
				throw new Error('Invalid Selection');
				break;
		}
	} catch (e) {
		writeError(e.message);
	}
};

scaffold();