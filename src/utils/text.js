function alternatingCapsReverse(s){
    const rev = s.split('').reverse().join('');
    return rev
        .split('')
        .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
        .join('');
}

module.exports = { alternatingCapsReverse };