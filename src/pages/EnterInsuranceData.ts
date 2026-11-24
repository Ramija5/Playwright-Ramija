import {Page, Locator} from '@playwright/test'
import {automobile} from '../utils/automobilemapper';
//import {EnterVehicleData} from './EnterVehicleData';


export class EnterInsurantDataPage{
    readonly page:Page;
    readonly firstName:Locator;
    readonly lastName:Locator;
    readonly dateofBirth:Locator;
    readonly gender:Locator;
    readonly streetAddress:Locator;
    readonly Country:Locator
    readonly Zipcode:Locator;
    readonly City:Locator;
    readonly Occupation: Locator;
    readonly hobby: Locator;
    readonly website: Locator;
    readonly Next:Locator;
    readonly Previous:Locator;


    constructor(page:Page,data:automobile){
        this.page = page;
        this.firstName = page.locator('#firstname');
        this.lastName = page.locator('#lastname');
        this.dateofBirth = page.locator('#birthdate');
        this.gender = page.locator('[value="Female"]');
        this.streetAddress = page.locator('#streetaddress');
        this.Country = page.locator("#country");
        this.Zipcode = page.locator('#zipcode');
        this.City = page.locator('#city');
        this.Occupation = page.locator("#occupation");
        this.hobby = page.locator('#cliffdiving');
        this.website = page.locator('#website');
        this.Next = page.locator('#nextenterproductdata');
        this.Next = page.locator('#nextenterproductdata');
        this.Previous=page.locator('#preventervehicledata');

    }
// Actionable Methods:
async enterInsurantData(data:automobile)
{
    await this.firstName.fill(String(data.firstName));
    await this.lastName.fill(String(data.lastName));
    await this.dateofBirth.fill(String(data.dateofBirth));
    await this.gender.click({force:true});
    await this.streetAddress.fill(String(data.streetAddress), {force:true});
    await this.Country.selectOption(data.Country);
    await this.Zipcode.fill(String(data.Zipcode));
    await this.City.fill(data.City);
    await this.Occupation.selectOption(data.Occupation);
    await this.hobby.check({force:true});
    //await this.website.fill(String(data.website),{force:true});
    
    
    
}


async InsuranceNext(){
    await this.Next.click();
}
async InsurancePrev()
{
    this.Previous.click();
}


        }
