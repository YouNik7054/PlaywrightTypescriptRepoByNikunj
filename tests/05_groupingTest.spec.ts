import {expect, test} from '@playwright/test';


test.describe('SmokeTesting',()=>{

test("grouping tests 1",{tag: ['@Smoke','@regression']}, async({page})=>{

})

})

test.describe('regression test',()=>{

test("grouping tests 2", async({page})=>{

})

test("grouping tests 3", async({page})=>{

})

})

