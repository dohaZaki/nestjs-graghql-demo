import { Field, ID, Int, ObjectType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty } from 'class-validator';
import { UserSettings } from "./UserSettings";
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, JoinColumn } from 'typeorm';

'typeorm';

@Entity({name: 'users'})  // used for typeOrm
@ObjectType()
export class User{

    @Field(() => ID )
     @PrimaryGeneratedColumn() 
    id:number ;

    @Column()
    @Field({nullable:false})
    username :string;

    @Column()
    @Field()
    @IsEmail()
    email:string

    @OneToOne(()=>UserSettings)
    @JoinColumn()
    @Field({nullable:true})
    settings?: UserSettings


}