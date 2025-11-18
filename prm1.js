'use strict'

compareToTen(15)        // prints: Valid
    .then(result => console.log(result))
    .catch(console.error)

compareToTen(8)         // prints: Give me more
    .then(result => console.log(result))
    .catch(console.error)

function compareToTen(num) {
    if (num >= 10) return Promise.resolve('Valid')
    else return Promise.reject('Give me more')
}