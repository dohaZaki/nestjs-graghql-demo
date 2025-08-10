import { createUserSettingsInput } from "@graphql/DTO/createUserSettingsInput";
import { User } from "@graphql/models/User";
import { UserSettings } from "@graphql/models/UserSettings";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";


@Injectable()
export class userSettingService{

    constructor(  // used to call data layer 
           @InjectRepository(UserSettings)
            private userSettingsRepository: Repository<UserSettings>,

            @InjectRepository(User)
            private userRepository: Repository<User>,  // to get the usersettings created with user
      ) {}

        getUserSettingById(userId: number) {
            return this.userSettingsRepository.findOneBy({ userId });
        }

       async createUserSettings(createUserSettingsData:createUserSettingsInput){

            // here need to check if user already exist or not before create settings to user 
        const findUser = await this.userRepository.findOneBy({
                id: createUserSettingsData.userId,
                });

    if (!findUser) throw new Error('User Not Found');

    // user id found
            const newSettings = this.userSettingsRepository.create(createUserSettingsData);
            const savedSettings= await this.userSettingsRepository.save(newSettings);
                    findUser.settings =savedSettings; // save new user setting to usersettings object in user
                    await this.userRepository.save(findUser);
                    return savedSettings;



        }
}