const{ test, expect } = require('@playwright/test');

test('api post request', async({ request }) => {


    await request.post('')

});