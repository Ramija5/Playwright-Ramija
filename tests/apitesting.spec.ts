//1** --?

import {test, expect} from '@playwright/test'
import process from 'node:process';


test("Get the Calculator", async({request})=>{


    const responce = await request.get('https://webservice.toscacloud.com/soap11/Calculator.svc?wsdl');
    
    console.log("Response text:", await responce.text());
    console.log("Status:", responce.status());
    console.log("OK:", responce.ok());
    console.log("Status Text:", responce.statusText());
    console.log("Headers:", responce.headers());
    console.log("Body:", responce.body());
    expect(responce.ok()).toBeTruthy();

})

test("Post New Coffee to the Server", async({request})=>{
   const responce =  await request.post('https://webservice.toscacloud.com/api/v1/Coffees',
        {
            data:{
                  "description": "new Coffee Details in HYD",
                  "id": 1,
                  "name": "BlackCoffeee"
                }
    });


    console.log('status', responce.status());


    // Validate Responce:
    expect(responce.ok()).toBeTruthy();    


    const responceBody = await responce.json();


    console.log("Responce Body", await responceBody);


    console.log("Description: ", await responceBody.description);
    console.log("Dynamic ID: ", await responceBody.id);
    console.log("name:", await responceBody.name);
});

//https://webservice.toscacloud.com/training/ 
/*REST Services
test("Post New Coffee to the Server", async({request})=>{
   const responce =  await request.post('https://webservice.toscacloud.com/api/v1/Coffees',
        {
            data:{
                  "description": "new Coffee Details in HYD",
                  "id": 1,
                  "name": "BlackCoffeee"
                }
    });


    console.log('status', responce.status());


    // Validate Responce:
    expect(responce.ok()).toBeTruthy();    


    const responceBody = await responce.json();


    console.log("Responce Body", await responceBody);


    console.log("Description: ", await responceBody.description);
    console.log("Dynamic ID: ", await responceBody.id);
    console.log("name:", await responceBody.name);
});
*/
test("Get All Coffee from the Server", async({request})=>{
    //const response = await request.get('https://webservice.toscacloud.com/api/training/Coffees');
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) throw new Error('BASE_URL environment variable is not set');
    const serviceKey = process.env.SERVICE_KEY;
    if (!serviceKey) throw new Error('SERVICE_KEY environment variable is not set');

    const response = await request.post(baseUrl,
        {
    params:{
        'key': serviceKey
    }
   ,
   
    data:
    {
        "description": "new Coffee Details in HYD",
        "id": 13,
        "name": "BlackCoffeee"
      }
   });

 console.log('status', response.status());
});