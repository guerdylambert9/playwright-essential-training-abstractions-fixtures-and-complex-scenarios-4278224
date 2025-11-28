
export function randomValueFromArray(array: string[]) {
    const randomIndex = Math.floor(Math.random() * array.length);

    // How the math works
    // const states = ["Alabama", "Alaska", "Arizona"]
    // 0.1 * 3 = .3 == 0 Alabama
    // 0.5 * 3 = 1.5 == 1 Alaska
    // 0.7 * 3 = 2.7 == 2 Arizona
    return array[randomIndex];
}