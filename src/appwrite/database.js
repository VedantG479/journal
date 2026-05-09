import { Client, TablesDB, ID, Query } from "appwrite"
import config from "../config/config"

class DatabaseService{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectId)
        this.tablesDB = new TablesDB(this.client)
    }

    async createRecord(userId, content, mood){
        return this.tablesDB.createRow(
            config.appwriteDatabaseId, 
            config.appwriteTableId, 
            ID.unique(), 
            {
                "content": content, 
                "userId": userId, 
                "mood": mood
            }
        )
    }

    async getRecords(userId){
        try{
            const result = await this.tablesDB.listRows(
                config.appwriteDatabaseId, 
                config.appwriteTableId, 
                [Query.equal('userId', userId)]
            )
            return result
        }
        catch(error){
            return null
        }
    }
}

const database = new DatabaseService()
export default database