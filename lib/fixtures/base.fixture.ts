import { mergeExpects, mergeTests } from "@playwright/test";
import {
  test as pageTest,
  expect as pageExpect,
} from "@fixtures/pages.fixture";

import {
  test as consoleTest,
  expect as consoleExpect,
} from "@fixtures/console.fixture";

import {
  test as pagesTest
} from "@fixtures/pages.fixture";

export const test = mergeTests(pageTest, consoleTest, pagesTest);
export const expect = mergeExpects(pageExpect, consoleExpect);
