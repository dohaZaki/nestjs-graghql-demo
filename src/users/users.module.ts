import { UserResolver } from "src/users/UserResolver";
import { Module } from "@nestjs/common";
import { UserService } from "./UserService";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@graphql/models/User";
import { userSettingService } from "./UserSettingService";
import { UserSettings } from "@graphql/models/UserSettings";
import { UserSettingsResolver } from "@graphql/resolvers/UserSettingsResolver";

@Module({
    imports:[
        TypeOrmModule.forFeature([User , UserSettings])  // map to Entities used in module
    ],
    providers:[UserResolver,UserService , userSettingService , UserSettingsResolver] // map to all services used in module
})
export class UserModule{

}