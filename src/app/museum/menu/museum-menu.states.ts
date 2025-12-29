// All possible UI states for the Museum menu.
// You can use a string union instead of enum to play nicely with templates.

export type MuseumMenuState =
    | 'ROOT' // top level: Options / Write Entry / Search
    | 'OPTIONS' // Filter / Sort / Randomize
    | 'FILTER' // Language / Amount
    | 'FILTER_LANGUAGE' // German / English / Clear
    | 'FILTER_AMOUNT' // Number / Show all
    | 'SORT' // Date / Length / Votes / Clear
    | 'SEARCH' // Search bar
