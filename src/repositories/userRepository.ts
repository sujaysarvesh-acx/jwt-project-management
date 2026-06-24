import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";
import { User } from "../models/User";

const TABLE_NAME = "Users";

export const createUser = async (user: User) => {
  const command = new PutCommand({
    TableName: TABLE_NAME,
    Item: user,
  });

  await dynamoDb.send(command);
};