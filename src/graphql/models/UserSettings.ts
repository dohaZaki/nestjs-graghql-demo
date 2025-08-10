import { DefaultValuePipe } from "@nestjs/common";
import { Field, ID, Int, ObjectType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({name:'user_settings'})
@ObjectType()
export class UserSettings {


    @PrimaryColumn()
    @Field(() => ID)
    userId : number ;

    @Column()
    @Field({defaultValue : false })
    receiveNotifications : boolean;

    @Column()
    @Field({defaultValue : false })
    receiveEmails : boolean;
}