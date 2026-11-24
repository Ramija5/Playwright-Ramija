import { Page, Locator } from '@playwright/test';
import { automobile } from '../utils/automobilemapper';

export class EnterVehicleData {
   readonly Make: Locator;
   readonly enginePerformancekW: Locator;
   readonly dateOfManufacture: Locator;
   readonly numberOfSeats: Locator;
   readonly fuelType: Locator;
   readonly listPriceUSD: Locator;
   readonly licensePlateNumber: Locator;
   readonly annualMileagemi: Locator;
   readonly Next: Locator;
   readonly payload: Locator;
   readonly totalWeight: Locator;

   constructor(page: Page) {
      this.Make = page.locator('#make');
      this.enginePerformancekW = page.locator('#engineperformance');
      this.dateOfManufacture = page.locator('#dateofmanufacture');
      this.numberOfSeats = page.locator('#numberofseats');
      this.fuelType= page.locator('#fuel');
      this.listPriceUSD = page.locator('#listprice');
      this.licensePlateNumber = page.locator('#licenseplatenumber');
      this.annualMileagemi = page.locator('#annualmileage');
      this.Next = page.locator('#nextenterinsurantdata');
      this.payload = page.locator('#payload');
      this.totalWeight = page.locator('#totalweight');
   }

 async enterVehicleData(data: automobile)
 {
    await this.Make.selectOption(String(data.Make));
    await this.enginePerformancekW.fill(String(data.enginePerformancekW));
    await this.dateOfManufacture.fill(String(data.dateOfManufacture));
    await this.numberOfSeats.selectOption(String(data.numberOfSeats));
    await this.fuelType.selectOption(String(data.fuelType));
    await this.listPriceUSD.fill(String(data.listPriceUSD));
    await this.licensePlateNumber.fill(String(data.licensePlateNumber));
    await this.annualMileagemi.fill(String(data.annualMileagemi));
    
}
async truckfields(data: automobile)
{
  await this.payload.fill(String(data.payload));
  await this.totalWeight.fill(String(data.totalWeight));
}
async clickNext()
{
 await this.Next.click();
}

}
