import {test,expect} from '@playwright/test'
import {DBinfo} from '../CommonDB/DBCommoninfo'

test.describe("Test Scenario on Getting Employeedata",async()=>
{
    let db : DBinfo;

test.beforeAll(()=>
{

 db = new DBinfo(); // we are creating object reference for DBinfo class
 
})
test("Test Case on Getting Employeename with Depart as Leadership",async()=>
{
    //Running the query to get the employeetable-1
    const Query : any = await db. QueryData("select count(*) from emp_tbl");

    const Query1 : any = await db. QueryData(`select E. empname, C.COUNTRYNAME from EMP_TBL E, DEPT_TBL D, COUNTRY_TBL C , FACT_DETAILS_TBL F
where E. EMPKEY = F.EKEY and D.DEPKEY = F.DKEY and C.CNTKEY = F.CKEY and
D. DEPNAMENAME = 'Leadership'`);

    //Printing the output of the query
    console.log(Query);
    console.log(Query1);

    

})

})