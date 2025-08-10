import { Field, ID, InputType } from "@nestjs/graphql";

@InputType()
export class createUserSettingsInput{
    
    
        @Field(() => ID)
        userId : number ;
    
        @Field({nullable:true ,defaultValue:false})
        receiveNotifications : boolean;
    
        @Field({nullable:true , defaultValue:false})
        receiveEmails : boolean;
}