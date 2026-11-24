import { automobile } from "../utils/automobilemapper";
import { Locator, Page } from "@playwright/test";

export class EnterProductDataPage{

  readonly page:Page; 
  readonly StartDate : Locator
  readonly InsuranceSum : Locator
  readonly MeritRating : Locator
  readonly DamageInsurance: Locator
  readonly OptionalProducts: Locator
  readonly CourtesyCar: Locator
  readonly Next:Locator;
  readonly Prev:Locator

  constructor(page:Page)
  {
    this.page=page;
    this.Prev=page.locator('preventerinsurancedata')
    this.Next=page.locator('#nextselectpriceoption') ;
    this.StartDate=page.locator('#startdate');
    this.InsuranceSum=page.locator('#insurancesum')
    this.MeritRating=page.locator('#meritrating')
    this.DamageInsurance=page.locator('#damageinsurance')
    this.OptionalProducts = page.locator('#EuroProtection');
    this.CourtesyCar=page.locator('#courtesycar');
  }

  async enterProductData(data:automobile)
  {
   await this.StartDate.fill(String(data.StartDate));
   await this.InsuranceSum.selectOption(String(data.InsuranceSum));
   if (data["DamageInsurance"] == null || !String(data["DamageInsurance"]).trim()) {
    throw new Error('Missing "DamageInsurance" value in the product test data');
   }
   await this.DamageInsurance.selectOption(String(data.DamageInsurance));
   //const optionalProducts = this.page.locator(
  //   `[name="Optional Products[]"][value="${data.OptionalProducts.trim()}"]`,
   //);
   await this.OptionalProducts.check({force: true});
   
}

async meritCurt(data:automobile){
  await this.MeritRating.selectOption(data.MeritRating);
  await this.CourtesyCar.selectOption(data.CourtesyCar);
}
async ProductNext()
{
    this.Next.click();
}

async ProductPrev()
{
    this.Prev.click();
}
}