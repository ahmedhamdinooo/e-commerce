import userModel from './user.model.js'
import * as factory from '../handlers/handel.factory.js'


//to add new users
export const createuser = factory.createOne(userModel)


// to get all users
export const getalluser=factory.getall(userModel)

// to get specific users
export const getuser=factory.getbyid(userModel)

// to update specific users
export const updateusers=factory.Updateone(userModel)



// to delete specific users
export const deleteuser=factory.deleteone(userModel)

// to change password
export const Changepassword = factory.Changepassword(userModel)