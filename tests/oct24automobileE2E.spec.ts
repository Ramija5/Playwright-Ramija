import {test} from '../src/fixtures/VIFixtures';
import {HomePage} from '../src/pages/HomePage';
import {join} from 'node:path';
import {ExcelReader} from '../src/readers/ExcelReader';
import { automobile } from '../src/utils/automobilemapper';
import { readFile } from 'xlsx';
import { EnterVehicleData } from '../src/pages/EnterVehicleData';
import { EnterInsurantDataPage } from '../src/pages/EnterInsuranceData';
import { SelectPricePage } from '../src/pages/SelectPricePage';
import { SendQuotePage } from '../src/pages/SendQuotePage';
import {EnterProductDataPage} from '../src/pages/EnterProductDataPage';
//read excel data
const XLFilePath=join(__dirname, '../src/test-data/automobile.xlsx')
    const data:ExcelReader[]=ExcelReader.readExcel(XLFilePath,'Sheet1');
    for(let i in data)
    {
        console.log(data[i]);
    }


test('clickonautomobile',async({page})=>{

    //Read Excel
    
    
    //HomePage
    const HP=new HomePage(page);
    await HP.navigatetoapp();
    await HP.clickautomobile();

    // Enter Vehicle Data
    const AMP=new EnterVehicleData(page);
    for(const i in data )
    {
    await AMP.enterVehicleData(data[i]);
    }
    await AMP.clickNext();

    //Enter Insurance Data
    const EIP =new EnterInsurantDataPage(page,data);
    for(let i in data)
    {
    await EIP.enterInsurantData(data[i]);
    }
    await EIP.InsuranceNext();

    //Enter Product Data
    const PDP = new EnterProductDataPage(page);
    for(let i in data)
    {
        await PDP.enterProductData(data[i]);
        await PDP.meritCurt(data[i]);
    }
    await PDP.ProductNext();

    //SelectpricePage
    const PP=new SelectPricePage(page,data);
    for(let i in data)
    {
        await PP.SelectPrice(data[i]);
    }

  //SenQuotepage
  const SQP=new SendQuotePage(page,data);
  for(let i in data)
  {
    await SQP.SendQuote(data[i]);
  }

    await page.waitForTimeout(5000);
})


 //Read Excel Data;
   /* const xlfilepath= 'src/test-data/automobile.xlsx';
    const sheetname='Sheet1';
    const reader=new ExcelReader();
    const testdata= reader.readExcel(xlfilepath,sheetname);
    console.log(testdata);
*/
test.only('truckinsurance',async({page,HomePage,InsurantDataPage,ProductDataPage,PricePage,QuotePage, VehicleDataPage})=>{
    await HomePage.navigatetoapp();
    await HomePage.clicktruck();

        await VehicleDataPage.enterVehicleData(data[0]);
        //console.log(data[0].dateOfManufacture);
        await VehicleDataPage.truckfields(data[0]);
    
    await VehicleDataPage.clickNext();
        await InsurantDataPage.enterInsurantData(data[0]);
    
    await InsurantDataPage.InsuranceNext();
        await ProductDataPage.enterProductData(data[0]);
    
    await ProductDataPage.ProductNext();
    await page.waitForTimeout(5000);
        await PricePage.SelectPrice(data[0]);
    await PricePage.PriceNext();
    

   /* for(let i in data)
    {
        await QuotePage.SendQuote(data[i]);
    }
        */
       const username = process.env.QUOTE_USERNAME;
       const password = process.env.QUOTE_PASSWORD;


    await QuotePage.send();

    await page.waitForTimeout(5000);

})