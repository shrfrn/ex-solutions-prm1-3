'use strict'

makeAllCaps(['cucumber', 'tomatos', 'avocado'])
    .then(sortWords)
    .then(console.log)
    .catch(err => console.error(err))


makeAllCaps(['cucumber', 44, true])
    .then(sortWords)
    .then((res) => console.log(res))
    .catch(err => console.error(err))


function makeAllCaps(words) {
    if (words.every(word => typeof word === 'string')) {
        return Promise.resolve(words.map(word => word.toUpperCase()))
    } else {
        return Promise.reject('Invalid array')
    }
}

function sortWords(words) {
    const sortedWords = words.toSorted((a, b) => a.localeCompare(b))
    return Promise.resolve(sortedWords)
}