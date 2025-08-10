import { createUserSettingsInput } from "@graphql/DTO/createUserSettingsInput";
import { UserSettings } from "@graphql/models/UserSettings";
import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { mockUserSettings } from "src/_mocks_/mockUserSettings";
import { userSettingService } from "src/users/UserSettingService";

@Resolver()
export class UserSettingsResolver{

      constructor(private userSettingsService: userSettingService) {}

    @Mutation(returns=>UserSettings)
   async createUserSettings(@Args('createUserSettingsData') createUserSettingsData:createUserSettingsInput){
      const userSetting = await this.userSettingsService.createUserSettings(createUserSettingsData);
      return userSetting;

    }

}