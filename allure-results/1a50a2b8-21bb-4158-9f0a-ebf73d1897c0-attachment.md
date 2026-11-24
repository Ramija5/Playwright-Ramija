# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: oct24automobileE2E.spec.ts >> truckinsurance
- Location: tests\oct24automobileE2E.spec.ts:81:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#priceTable') to be visible
    36 × locator resolved to hidden <table id="priceTable" name="Price Table">…</table>

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - banner [ref=f1e3]:
    - generic [ref=f1e5]:
      - link [ref=f1e6] [cursor=pointer]:
        - /url: index.php
        - img "Tricentis Logo" [ref=f1e7]
        - generic [ref=f1e8]:
          - heading "Vehicle Insurance Application" [level=1] [ref=f1e9]
          - text: This is a sample application, Version 1.0.1
      - generic [ref=f1e11]:
        - link " Visit Support!" [ref=f1e12] [cursor=pointer]:
          - /url: https://support.tricentis.com
          - generic [ref=f1e13]: 
          - text: Visit Support!
        - textbox "Search Support..." [ref=f1e14]
        - button "" [ref=f1e15] [cursor=pointer]
    - generic [ref=f1e18]:
      - generic [ref=f1e19]:
        - text: 
        - list [ref=f1e20]:
          - listitem [ref=f1e21]:
            - link "Automobile" [ref=f1e22] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=f1e23]:
            - link "Truck" [ref=f1e24] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=f1e25]:
            - link "Motorcycle" [ref=f1e26] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=f1e27]:
            - link "Camper" [ref=f1e28] [cursor=pointer]:
              - /url: "#"
      - link "Request Demo" [ref=f1e30] [cursor=pointer]:
        - /url: http://www.tricentis.com/tricentis-tosca-testsuite/tosca-testsuite-trial/
  - main [ref=f1e31]:
    - generic [ref=f1e33]:
      - link "Home" [ref=f1e34] [cursor=pointer]:
        - /url: index.php
      - text: Truck Insurance
  - generic [ref=f1e35]:
    - generic [ref=f1e38]:
      - navigation [ref=f1e39]:
        - list:
          - listitem [ref=f1e40]:
            - link "Enter Vehicle Data 0" [ref=f1e41] [cursor=pointer]:
              - /url: "#"
              - text: Enter Vehicle Data
              - generic [ref=f1e42]: "0"
          - listitem [ref=f1e43]:
            - link "Enter Insurant Data 0" [ref=f1e44] [cursor=pointer]:
              - /url: "#"
              - text: Enter Insurant Data
              - generic [ref=f1e45]: "0"
          - listitem [ref=f1e46]:
            - link "Enter Product Data 0" [ref=f1e47] [cursor=pointer]:
              - /url: "#"
              - text: Enter Product Data
              - generic [ref=f1e48]: "0"
          - listitem [ref=f1e49]:
            - link "Select Price Option 1" [ref=f1e50]:
              - /url: "#"
              - text: Select Price Option
              - generic [ref=f1e51]: "1"
          - listitem [ref=f1e52]:
            - link "Send Quote 4" [ref=f1e53] [cursor=pointer]:
              - /url: "#"
              - text: Send Quote
              - generic [ref=f1e54]: "4"
      - generic [ref=f1e56]:
        - text:   
        - generic [ref=f1e57]:
          - paragraph [ref=f1e64]: Please, complete the first three steps to see the price table.
          - text:  
        - text:     
    - generic [ref=f1e67]:
      - navigation [ref=f1e68]:
        - link "About" [ref=f1e69] [cursor=pointer]:
          - /url: http://www.tricentis.com/about
        - link "Products" [ref=f1e70] [cursor=pointer]:
          - /url: http://www.tricentis.com/tricentis-tosca-testsuite
        - link "Events & Webinars" [ref=f1e71] [cursor=pointer]:
          - /url: http://www.tricentis.com/events-webinars
        - link "Resources" [ref=f1e72] [cursor=pointer]:
          - /url: http://www.tricentis.com/resources
        - link "Services" [ref=f1e73] [cursor=pointer]:
          - /url: http://www.tricentis.com/services
      - generic [ref=f1e74]:
        - link "" [ref=f1e75] [cursor=pointer]:
          - /url: https://www.facebook.com/TRICENTIS
        - link "" [ref=f1e77] [cursor=pointer]:
          - /url: https://twitter.com/Tricentis
        - link "" [ref=f1e79] [cursor=pointer]:
          - /url: https://plus.google.com/108151335013813449490/posts
      - generic [ref=f1e81]: Copyright 2021 by Tricentis GmbH. All rights reserved.
```

# Test source

```ts
  1  | import { ExcelReader} from "../readers/ExcelReader";
  2  | import { automobile } from "../utils/automobilemapper";
  3  | import { HomePage } from "./HomePage";
  4  | import { EnterVehicleData } from "./EnterVehicleData";
  5  | import { Locator, Page } from "@playwright/test";
  6  | 
  7  | export class SelectPricePage{
  8  | 
  9  |   readonly page:Page; 
  10 |   readonly SelectOption : Locator;
  11 |   readonly Next:Locator;
  12 |   readonly Previ:Locator
  13 |   readonly pricetable:Locator;
  14 | 
  15 |   constructor(page:Page,data:automobile)
  16 |   {
  17 |      this.page= page;
  18 |      this.pricetable=page.locator('#priceTable')
  19 |      this.SelectOption=page.locator('input[name="Select Option"]');
  20 | 
  21 |      this.Next=page.locator('#nextsendquote');
  22 |      this.Previ=page.locator('#preventerproductdata');
  23 | 
  24 |   }
  25 | 
  26 |   async SelectPrice(data:automobile)
  27 |   {
> 28 |       await this.pricetable.waitFor({ state: 'visible', timeout: 60000 });
     |                             ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  29 |       await this.pricetable.locator(`input[name="Select Option"][value="${data.SelectOption}"]`).check({force: true});
  30 |   }
  31 |   async PriceNext()
  32 | {
  33 |     this.Next.click();
  34 | }
  35 | 
  36 | async PricePrev()
  37 | {
  38 |     this.Previ.click();
  39 | }
  40 | }
  41 | 
```