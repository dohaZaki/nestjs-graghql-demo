import { createUserInput } from "@graphql/DTO/createUserInput";
import { User } from "@graphql/models/User";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class UserService{
  constructor(  // used to call data layer 
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  getUsers(){
    return this.usersRepository.find({ relations: ['settings'] });
  }

  createUser(createUserData:createUserInput){
      const newUser = this.usersRepository.create(createUserData);
    return this.usersRepository.save(newUser);
  }

  getUserById(id:number){
    return this.usersRepository.findOne({
      where: { id },
      relations: ['settings'],
    })
  }
}