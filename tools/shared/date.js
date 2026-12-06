export const formatDate = (d = null, format = 'YYYY-MM-DD') => {
	const date = d ?? new Date();

	const month = (date.getMonth() + 1).toString();
	const day = date.getDate().toString();
	const year = date.getFullYear();

	switch (format) {
		case 'YYYY-MM-DD':
			return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`

		default:
			return 'Unknown Format';
	}
}

export const getDate = (d = null) => {
	const today = d ?? new Date();

	return `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}T${today.getHours().toString().padStart(2, '0')}:${today.getMinutes().toString().padStart(2, '0')}:00.000Z`;
};

export const isDateBetween = (start, end, dateToCheck) => {
	const startNumber = (new Date(start)).toTemporalInstant().epochMilliseconds;
	const dateToCheckNumber = (new Date(dateToCheck)).toTemporalInstant().epochMilliseconds;
	const endNumber = (new Date(end)).toTemporalInstant().epochMilliseconds;

	return dateToCheckNumber >= startNumber && dateToCheckNumber <= endNumber;
}

export const getMonthName = (monthNumber) => {
	switch (monthNumber) {
		case 1:
			return 'January';
		case 2:
			return 'February';
		case 3:
			return 'March';
		case 4:
			return 'April';
		case 5:
			return 'May';
		case 6:
			return 'June';
		case 7:
			return 'July';
		case 8:
			return 'August';
		case 9:
			return 'September';
		case 10:
			return 'October';
		case 11:
			return 'November';
		case 12:
			return 'December';
		default:
			throw new Error('Unknown Month');
	}
}

export const getLongDate = (d = null) => {
	const today = d ?? new Date();

	return `${getMonthName(today.getMonth() + 1)} ${today.getDate()}, ${today.getFullYear()}`;
};