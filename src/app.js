/* eslint-disable no-console */
'use strict';

const argv = process.argv.slice(2);
const action = argv[0];
const numList = argv.slice(1).filter((num) => !isNaN(num));

const add = (numberList) => numberList.reduce((sum, num) => sum + +num, 0);

const multiply = (numberList) => numberList.reduce((mul, num) => mul * num, 1);

const operationMap = {
  add,
  multiply,
};

if (!Object.keys(operationMap).includes(action)) {
  return console.log('Operation is not supported!');
}

if (!numList.length) {
  return console.log(`There is nothing to ${action}`);
}

console.log(operationMap[action](numList));
