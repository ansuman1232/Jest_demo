import {sum} from "./sum.js"
//===for multiple test case use describe==
describe("test for sum function",()=>{
//=====all test cases========
test("2 + 2 = 4",()=>{expect(sum(2,2)).toBe(4)})
test("2 + 5 = 7",()=>{expect(sum(2,5)).toBe(7)})
test("2 + -5 = -3",()=>{expect(sum(2,-5)).toBe(-3)})

})