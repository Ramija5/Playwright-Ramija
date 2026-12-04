# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dbops.spec.ts >> dbops
- Location: tests\dbops.spec.ts:6:5

# Error details

```
error: syntax error at or near "["
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import {db} from '../database/dbconnection';
  3  | import {Queryuery} from 'pg';
  4  | 
  5  | 
  6  | test('dbops',async()=>{
> 7  |     const res=await db.query(`select * from  employee where emp_desc=['job']`);
     |               ^ error: syntax error at or near "["
  8  |      console.log(res.rows)
  9  | 
  10 |  })
```