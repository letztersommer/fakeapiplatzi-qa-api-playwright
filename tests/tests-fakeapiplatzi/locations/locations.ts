//[GET] https://api.escuelajs.co/api/v1/locations?origin=6.2071641,-75.5720321

import { test, expect } from '@playwright/test';

test('get locations by origin - response should contain all needed info', {
    tag: ['@locations', '@smoke']}, 
    
    async ({request}) => {

        const response = await request.get('locations', {
            params: {
                origin: '6.2071641,-75.5720321'
            },
        });
    
})