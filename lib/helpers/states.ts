import { randomValueFromArray } from "@helpers/arrays";

export function randomState() {
  const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "California",
    "Colorado",
    "Connecticut",
  ];
  return randomValueFromArray(states);
}
