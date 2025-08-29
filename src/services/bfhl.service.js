const { alternatingCapsReverse } = require('../utils/text');

// Regex helpers
const isNumeric = (s) => /^[0-9]+$/.test(s);
const isAlpha = (s) => /^[A-Za-z]+$/.test(s);
const isSingleSpecial = (s) => s.length === 1 && /[^A-Za-z0-9]/.test(s);

function parseData(data){
    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let letters = [];


    let sum = 0n;


    for(const raw of data){
        const token = String(raw);


        if(isNumeric(token)){
            const n = BigInt(token);
            (n % 2n === 0n ? even_numbers : odd_numbers).push(token);
            sum += n;
            continue;
        }


        if(isAlpha(token)){
            alphabets.push(token.toUpperCase());
            const chars = token.match(/[A-Za-z]/g) || [];
            letters = letters.concat(chars);
            continue;
        }


        if(isSingleSpecial(token)){
            special_characters.push(token);
        }else if (/^[^A-Za-z0-9]+$/.test(token)){
            special_characters.push(...token.split(''));
        }
        const mixedLetters = token.match(/[A-Za-z]+/g);
        if (mixedLetters) {
            letters = letters.concat(mixedLetters.join('').split(''));
        }
    }

    const concat_string = alternatingCapsReverse(letters.join(''));
    return {
        odd_numbers,
        even_numbers,
        alphabets,
        special_characters,
        sum: sum.toString(),
        concat_string
    };
}


module.exports = { parseData };