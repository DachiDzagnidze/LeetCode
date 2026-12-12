/**
 * @param {string} s
 * @return {number}
 */

var myAtoi = function(s) {
    let i = 0;
    let sign = 1;
    let num = 0;

    while (s[i] === " ") {
        i++;
    }

    if (s[i] === "-") {
        sign = -1;
        i++;
    } else if (s[i] === "+") {
        i++;
    }

    while (s[i] >= "0" && s[i] <= "9") {
        num = num * 10 + (s[i] - "0");

        if (num > 2147483647) {
            return sign === 1 ? 2147483647 : -2147483648;
        }

        i++;
    }

    return num * sign;
};
