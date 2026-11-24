import { ExcelReader} from "../readers/ExcelReader";
import { automobile } from "../utils/automobilemapper";
import { HomePage } from "./HomePage";
import { EnterVehicleData } from "./EnterVehicleData";
import { Locator, Page } from "@playwright/test";

export class SendQuotePage{

  readonly page:Page; 
  readonly EMail : Locator
  readonly Phone: Locator
  readonly Username : Locator
  readonly Password : Locator;
  readonly ConfirmPassword : Locator
  readonly Comments: Locator
  readonly Send:Locator;
  readonly Pre:Locator
 

  constructor(page:Page,data:automobile)
  {
      this.page = page;
        this.EMail = page.locator('#email');
        this.Phone = page.locator('#phone')
        this.Username = page.locator('#username')
        this.Password = page.locator('#password');
        this.ConfirmPassword = page.locator('#password');
        this.Comments = page.locator('#Comments');
        this.Send = page.locator('#sendemail');
        this.Pre = page.locator('#preventerselectpriceoption');
  }

  async SendQuote(data:automobile)
  {
    this.EMail.fill(data.EMail);
    this.Phone.fill(data.Phone);
    this.Username.fill(process.env.QUOTE_USERNAME!);
    this.Password.fill(process.env.QUOTE_PASSWORD!);
    this.ConfirmPassword.fill(process.env.QUOTE_PASSWORD!);
    this.Comments.fill(data.Comments)
  }
  async send()
  {
    this.Send.click();
  }
  async pre(){
    this.Pre.click();
  }

}