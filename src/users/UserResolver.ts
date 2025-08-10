import { Resolver ,Query, Args, Int, ResolveField, Parent, Mutation} from "@nestjs/graphql";
import { User } from "../graphql/models/User";
import { mockUsers } from "src/_mocks_/mockUsers";
import { UserSettings } from "@graphql/models/UserSettings";
import { mockUserSettings } from "src/_mocks_/mockUserSettings";
import { createUserInput } from "@graphql/DTO/createUserInput";
import { emitWarning } from "process";
import { UserService } from "./UserService";
import { userSettingService } from "./UserSettingService";

let userIdCounter = 5; // manual counter


@Resolver((of)=>User)  // (of)=>User //  that means here in resolver the parent is User
export class UserResolver {

    constructor(    // here  to use service class
    private userService: UserService,
   private userSettingService: userSettingService,
  ) {}                        

    @Query((returns)=> User)
    getUser(){
        return{
            id:1,
            username:'ali',
            email:"ali@yahoo.net"
        }
    }

    @Query((returns)=> User ,{nullable:true})  // if id not found so should return null so use ,{nullable:true}
    getUserByID(@Args('id',{type:() => Int}) id:number){
        return this.userService.getUserById(id)
    }

     @Query(()=> [User] ) 
     getUsers(){
        return this.userService.getUsers();
     }


     // if using relational db , no need using ResolveField , use queries instead
    //  @ResolveField((returns)=>UserSettings ,{name :"settings",nullable:true} ) // to get childern data from parent
    //  getUserSettings(@Parent()user:User){
    //     return this.userSettingService.getUserSettingById(user.id)
    //  }

     // will use here relational data 
     // here using mutation for creating a data 

      @Mutation(() => User)
    createUser(@Args('createUserData') createUserData: createUserInput) {
    return this.userService.createUser(createUserData);
  }

}
