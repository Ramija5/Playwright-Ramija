import {test,expect} from '@playwright/test';
import {db} from '../database/dbconnection';
import {Queryuery} from 'pg';


test('dbops',async()=>{
    const res=await db.query(`select * from  employee where emp_desc=$1`,['job']);
     console.log(res.rows)

 })