// Returns midnight on the Monday of the week containing `date`
// date.getFullYear(), date.getMonth(), date.getDate() are built in features in JS btw.
export function getMonday(date) {
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate()) //Sets date as todays date


    // getDay() sets 0 as Sunday as standard, so we shift it so that Monday = 0. Math!
    const daysSinceMonday = (monday.getDay() + 6) % 7
    monday.setDate(monday.getDate() - daysSinceMonday)
    return monday
}


// toDateString() turns a date into a string with only the date part, like "Sat Nov 21 2026"
// Say today is Saturday 21 Nov, and the calendar shows Mon 16 Nov to Sun 22 Nov.
// Mon 16, Tue 17, Wed 18, Thu 19, Fri 20, Sat 21, Sun 22
//
// When React draws the 7 column headers, it loops over them, and for each one it needs to decide: should this header get the today style?
// Mon 16 vs today → different days → no highlight
// ...
// Sat 21 vs today → same day → gets the today class
// Sun 22 vs today → different → no highlight
export const isSameDay = (a, b) => a.toDateString() === b.toDateString()


// A small shortcut so we don't write 'en-GB' every time.
// toLocaleDateString is built into Date, and options controls which parts appear ({ weekday: 'short' } → "Mon").
export const fmt = (date, options) => date.toLocaleDateString('en-GB', options)


// ISO 8601 week number: week 1 is the week containing the year's first Thursday
export function getWeekNumber(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)) // move to the Thursday of this week
    const week1 = new Date(d.getFullYear(), 0, 4)       // Jan 4th is always in week 1
    return 1 + Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7)
}