import {test,expect,Locator,Page,Browser,BrowserContext} from '@playwright/test';


export class HomePage
{
    //Properties
    readonly page:Page;
    readonly Automobile:Locator;
    readonly Truck:Locator;
    readonly Motorcycle:Locator;
    readonly Camper:Locator;
    readonly Visitsupport:Locator;
    readonly Requestdemo:Locator;
    readonly Searchsupport:Locator;

    //constructor
    constructor(page:Page)
    {
        this.page=page;
        this.Automobile=page.getByRole('link',{name:"Automobile",exact:true});
        this.Truck=page.getByRole('link',{name:"Truck",exact:true});
        this.Motorcycle=page.getByRole('link',{name:"Motorcycle",exact:true});
        this.Camper=page.getByRole('link',{name:"Camper",exact:true});
        this.Visitsupport=page.getByRole('link',{name:"Visit Support!",exact:true});
        this.Requestdemo=page.getByRole('link',{name:"Request Demo",exact:true});
        this.Searchsupport=page.getByPlaceholder('Search Support...');
    }
   //action methods
   async navigatetoapp()
   {
    //await this.page.goto('https://sampleapp.tricentis.com/101/index.php',{waitUntil:'domcontentloaded'});
    await this.page.goto(`${process.env.BASEURL}`,{waitUntil:'domcontentloaded'});   
}
   async clickautomobile()
   {
    await this.Automobile.click();
   }
   async clicktruck()
   {
    await this.Truck.click();
    await this.page.waitForTimeout(2000);
   }
   async clickMotorcycle()
   {
    await this.Motorcycle.click();
   }
   async clickcamper()
   {
    await this.Camper.click();
   }
   async clickrequestdemo()
   {
    await this.Requestdemo.click();
   }
   async clickvisitsupport()
   {
    await this.Visitsupport.click();
   }
   async clicksearchsupport()
   {
    await this.Searchsupport.fill('RAM');
    await this.Searchsupport.press('ENTER');
   }

}