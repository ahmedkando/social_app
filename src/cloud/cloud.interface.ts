export interface ICloudProvider{
    upload(file:Express.Multer.File,path:string):Promise<string>

    delete(key:string):Promise<void>;
    

    getFile(key:string):Promise<NodeJS.ReadableStream | null>;


}

// todo clodanary
// todo DO