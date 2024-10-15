import { AddOptions, Duration, Interval, Options } from "./types.js";

export function toDate(argument: number | string | Date, context?: any): Date {
    return new Date(context || argument);
}

export function addDays(date: Date | number, days: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in); // Convert to Date
    _date.setDate(_date.getDate() + days); // Add the specified number of days
    return _date; // Return the new date
}

export function isSaturday(date: Date): boolean {
    return date.getDay() === 6;
}

export function isSunday(date: Date): boolean {
    return date.getDay() === 0;
}

export function isWeekend(date: Date): boolean {
    return isSaturday(date) || isSunday(date);
}

export function add(date: Date | number, duration: Duration, options?: AddOptions): Date {
    const {
        years = 0,
        months = 0,
        weeks = 0,
        days = 0,
        hours = 0,
        minutes = 0,
        seconds = 0,
    } = duration;

    const _date = toDate(date, options?.in);
    const dateWithMonths = months || years ? addMonths(_date, months + years * 12) : _date;
    const dateWithDays = days || weeks ? addDays(dateWithMonths, days + weeks * 7) : dateWithMonths;

    const totalMilliseconds = seconds * 1000 + minutes * 60 * 1000 + hours * 60 * 60 * 1000;
    const finalDate = new Date(dateWithDays.getTime() + totalMilliseconds);

    return finalDate;
}

export function addBusinessDays(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    const startedOnWeekend = isWeekend(_date);

    if (isNaN(amount)) return new Date(NaN);

    const hours = _date.getHours();
    const sign = amount < 0 ? -1 : 1;
    const fullWeeks = Math.trunc(amount / 5);

    _date.setDate(_date.getDate() + fullWeeks * 7);
    let restDays = Math.abs(amount % 5);

    while (restDays > 0) {
        _date.setDate(_date.getDate() + sign);
        if (!isWeekend(_date)) restDays -= 1;
    }

    if (startedOnWeekend && isWeekend(_date) && amount !== 0) {
        if (isSaturday(_date)) _date.setDate(_date.getDate() + (sign < 0 ? 2 : -1));
        if (isSunday(_date)) _date.setDate(_date.getDate() + (sign < 0 ? 1 : -2));
    }

    _date.setHours(hours);
    return _date;
}

const millisecondsInHour = 60 * 60 * 1000;

export function addHours(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    return addMilliseconds(_date, amount * millisecondsInHour, options);
}

export function addMilliseconds(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    const newTime = _date.getTime() + amount;
    return new Date(newTime);
}

const millisecondsInWeek = 7 * 24 * 60 * 60 * 1000;

export function addISOWeekYears(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    const currentYear = getISOWeekYear(_date, options);
    return setISOWeekYear(_date, currentYear + amount, options);
}

export function getISOWeek(date: Date | number, options?: AddOptions): number {
    const _date = toDate(date, options?.in);
    const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
    return Math.round(diff / millisecondsInWeek) + 1;
}

export function getISOWeekYear(date: Date | number, options?: AddOptions): number {
    const _date = toDate(date, options?.in);
    const firstThursday = new Date(_date.getFullYear(), 0, 4);
    const firstWeekStart = startOfISOWeek(firstThursday);
    const diff = +startOfISOWeek(_date) - +firstWeekStart;
    return _date.getFullYear() + Math.floor(diff / millisecondsInWeek / 52);
}

export function setISOWeekYear(date: Date | number, year: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    const firstWeekStart = startOfISOWeekYear(new Date(year, 0, 1));
    return new Date(firstWeekStart.getTime() + (_date.getTime() % millisecondsInWeek));
}

export function startOfISOWeek(date: Date): Date {
    const day = date.getDay();
    const diff = day >= 1 ? day - 1 : 6; // Monday is 1
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - diff, 0, 0, 0, 0);
}

export function startOfISOWeekYear(date: Date): Date {
    const year = date.getFullYear();
    return startOfISOWeek(new Date(year, 0, 1));
}

const millisecondsInMinute = 60 * 1000;

export function addMinutes(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    _date.setTime(_date.getTime() + amount * millisecondsInMinute);
    return _date;
}

export function addMonths(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    if (isNaN(amount)) return new Date(NaN);
    if (!amount) return _date;

    const dayOfMonth = _date.getDate();
    const endOfDesiredMonth = new Date(_date);
    endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
    const daysInMonth = endOfDesiredMonth.getDate();

    if (dayOfMonth >= daysInMonth) {
        return endOfDesiredMonth;
    } else {
        _date.setFullYear(
            endOfDesiredMonth.getFullYear(),
            endOfDesiredMonth.getMonth(),
            dayOfMonth
        );
        return _date;
    }
}

export function addQuarters(date: Date | number, amount: number, options?: AddOptions): Date {
    return addMonths(date, amount * 3, options);
}

export function addSeconds(date: Date | number, amount: number, options?: AddOptions): Date {
    const _date = toDate(date, options?.in);
    _date.setTime(_date.getTime() + amount * 1000);
    return _date;
}

export function addWeeks(date: Date | number, amount: number, options?: AddOptions): Date {
    return addDays(date, amount * 7, options);
}

export function addYears(date: Date | number, amount: number, options?: AddOptions): Date {
    return addMonths(date, amount * 12, options);
}

export function areIntervalsOverlapping(
    intervalLeft: Interval,
    intervalRight: Interval,
    options?: Options
): boolean {
    const [leftStartTime, leftEndTime] = [
        +toDate(intervalLeft.start, options?.in),
        +toDate(intervalLeft.end, options?.in),
    ].sort((a, b) => a - b);
    
    const [rightStartTime, rightEndTime] = [
        +toDate(intervalRight.start, options?.in),
        +toDate(intervalRight.end, options?.in),
    ].sort((a, b) => a - b);

    if (options?.inclusive) {
        return leftStartTime <= rightEndTime && rightStartTime <= leftEndTime;
    }

    return leftStartTime < rightEndTime && rightStartTime < leftEndTime;
}


// Clamps a date within a given interval
export function clamp(date: Date | number, interval: Interval, options?: Options): Date {
    const [date_, start, end] = normalizeDates(
        options?.in,
        date,
        interval.start,
        interval.end,
    );

    return min([max([date_, start]), end]);
}

export function max(dates: (Date | number)[]): Date {
    let result: Date | undefined;

    dates.forEach((date) => {
        const date_ = toDate(date);
        if (!result || result < date_ || isNaN(+date_)) {
            result = date_;
        }
    });

    return result || new Date(NaN); // Return NaN date if no valid date is found
}

export function min(dates: (Date | number)[]): Date {
    let result: Date | undefined;

    dates.forEach((date) => {
        const date_ = toDate(date);
        if (!result || result > date_ || isNaN(+date_)) {
            result = date_;
        }
    });

    return result || new Date(NaN); // Return NaN date if no valid date is found
}

// Normalizes an array of dates to a specified context
export function normalizeDates(context: any, ...dates: (Date | number)[]): (Date | number)[] {
    const normalize = (date: Date | number): Date => {
        const date_ = toDate(date);
        return context ? new Date(date_.getTime()) : date_;
    };
    return dates.map(normalize);
}


// Completed clamp
// now closestIndexTo create this for next one