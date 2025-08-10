import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserResolver } from './users/UserResolver';
import { UserSettingsResolver } from './graphql/resolvers/UserSettingsResolver';
import { User } from '@graphql/models/User';
import { UserSettings } from '@graphql/models/UserSettings';
import { UserModule } from './users/users.module';
// import * as dotenv from 'dotenv';
// dotenv.config();
@Module({
  imports: [
    // Load environment variables from .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // GraphQL
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'src/schema.gql',
    }),

    // TypeORM with SQL Server
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
       // const server = config.get<string>('DB_HOST');
        const host = config.get<string>('DB_HOST');
        const port = parseInt(config.get<string>('DB_PORT') || '1433', 10);
        const username = config.get<string>('DB_USERNAME');
        const password = config.get<string>('DB_PASSWORD');
        let database = config.get<string>('DB_DATABASE');
       if (process.env.NODE_ENV === 'TEST') {
            database = 'graphql_tutorial_test'; // Override if you want specific names not from .env
            console.log("graphql_tutorial_test")
        } else {
            database = 'graphql_tutorial'; // Override if you want specific names not from .env
             console.log("graphql_tutorial")
        }
        const instanceName = config.get<string>('DB_INSTANCE');

        // Log to debug
        console.log('Connecting to SQL Server with:');
        if (!host) {
          throw new Error(`❌ Missing or invalid DB_HOST`);
        }

        return {
          type: 'mssql',
          host,
          port,
          username,
          password,
          database,
          synchronize: true,
          entities: [User ,UserSettings] ,   // pass the model class here
          options: {
         //   instanceName,
            trustServerCertificate: true,
            encrypt: false,
             // trustedConnection: true, 
          },
        };
      },
    }),
    UserModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
