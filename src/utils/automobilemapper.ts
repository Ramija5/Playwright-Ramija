import { ExcelReader } from "../readers/ExcelReader";

export interface automobile{

       Make: string;
       enginePerformancekW: string;
       dateOfManufacture: string;
       numberOfSeats: string;
       fuelType: string;
       listPriceUSD: string;
       licensePlateNumber: string;
       annualMileagemi: string;
       Next: string;


           firstName:string;
           lastName:string;
           dateofBirth:string;
           gender:string;
           streetAddress:string;
           Country:string
           Zipcode:string;
           City:string;
           Occupation: string;
           hobby: string;
           website: string;
         
           //Productdata
           
            StartDate :string
             InsuranceSum : string
             MeritRating : string
             DamageInsurance: string
             OptionalProducts: string
             CourtesyCar: string

             //Pricedata
             SelectOption: string;
             pricetable: string;

             //Sendquote page
             EMail : string
               Phone: string
               Username : string
               Password : string
              ConfirmPassword : string
               Comments: string
               Send:string
              Pre:string
             
       //extra truck fiekds
       payload: string;
        totalWeight: string;


}