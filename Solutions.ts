// Solution 1:
const multiplyValue = (value: number, multiplier: number = 2): number => {
    console.log(value * multiplier);
    return value * multiplier;
};

multiplyValue(10);
multiplyValue(10, 5);
multiplyValue(7, 0);


// Solution 2:
function processInput(value: string | number | boolean): string | number {
    if (typeof value === "string") {
        return value.trim().toLowerCase();
    }

    if (typeof value === "number") {
        return value * 10;
    }

    return value ? "Active" : "Inactive";
}


console.log(processInput("  TypeScript  "));
console.log(processInput(7));
console.log(processInput(true));
console.log(processInput(false));
