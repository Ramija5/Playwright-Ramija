import { test as base } from '@playwright/test';
import {HomePage} from '../pages/HomePage';
import { EnterVehicleData } from '../pages/EnterVehicleData';
import { EnterInsurantDataPage } from '../pages/EnterInsuranceData';
import { SelectPricePage } from '../pages/SelectPricePage';
import { SendQuotePage } from '../pages/SendQuotePage';
import {EnterProductDataPage} from '../pages/EnterProductDataPage';

type MyFixtures = {
      HomePage: HomePage;
      VehicleDataPage: EnterVehicleData;
      ProductDataPage: EnterProductDataPage;
      InsurantDataPage: EnterInsurantDataPage;
      PricePage: SelectPricePage;
      QuotePage: SendQuotePage;
};

export const test = base.extend<MyFixtures>(
    {
    HomePage:async ({ page }, use) => 
    {
        const Homepage = new HomePage(page);
        await use(Homepage);
    } ,
    VehicleDataPage: async ({ page }, use) => 
    {
        const VehicleDataPage = new EnterVehicleData(page);
        await use(VehicleDataPage);
    },
    ProductDataPage: async ({ page }, use) => 
    {
        const ProductDataPage = new EnterProductDataPage(page);
        await use(ProductDataPage);
    },
    InsurantDataPage: async ({ page }, use) => 
    {
        const InsurantDataPage = new EnterInsurantDataPage(page);
        await use(InsurantDataPage);
    },
    PricePage: async ({ page }, use) => 
    {
        const PricePage = new SelectPricePage(page);
        await use(PricePage);
    },
    QuotePage: async ({ page }, use) => 
    {
        const QuotePage = new SendQuotePage(page);
        await use(QuotePage);
    }
})

