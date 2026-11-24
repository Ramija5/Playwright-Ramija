import { ExcelReader} from "../readers/ExcelReader";
import { automobile } from "../utils/automobilemapper";
import { HomePage } from "./HomePage";
import { EnterVehicleData } from "./EnterVehicleData";
import { Locator, Page } from "@playwright/test";

export class SelectPricePage{

  readonly page:Page; 
  readonly SelectOption : Locator;
  readonly Next:Locator;
  readonly Previ:Locator
  readonly pricetable:Locator;

  constructor(page:Page,data:automobile)
  {
     this.page= page;
     this.pricetable=page.locator('#priceTable')
     this.SelectOption=page.locator('input[name="Select Option"]');

     this.Next=page.locator('#nextsendquote');
     this.Previ=page.locator('#preventerproductdata');

  }

  async SelectPrice(data:automobile)
  {
      await this.pricetable.waitFor({ state: 'visible', timeout: 60000 });
      await this.pricetable.locator(`input[name="Select Option"][value="${data.SelectOption}"]`).check({force: true});
  }
  async PriceNext()
{
    this.Next.click();
}

async PricePrev()
{
    this.Previ.click();
}
}
