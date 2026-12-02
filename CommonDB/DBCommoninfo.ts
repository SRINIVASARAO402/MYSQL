import dbconfing from '../UserConfigurationData/DBData.json'
import {Client} from 'pg'

export class DBinfo
{
    async QueryData(mysqlQuery: string) 
    {
        const databaseconect = new Client({
            host : dbconfing.h,
            port : dbconfing.p,
            user : dbconfing.un,
        password :dbconfing.pwd,
        database : dbconfing.DB

        })

await databaseconect.connect() //Connecting to the database

const querydata = await databaseconect.query(mysqlQuery) //Running the Query

await databaseconect.end();//DisConnecting to the Database

return querydata.rows; //Outputting the data from the query

 





       

    }
}