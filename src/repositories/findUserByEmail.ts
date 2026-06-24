import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";

const TABLE_NAME = "Users";

export const findUserByEmail = async (email: string) => {
  const command = new ScanCommand({
    TableName: TABLE_NAME,
    FilterExpression: "email = :email",
    ExpressionAttributeValues: {
      ":email": email,
    },
  });

  const response = await dynamoDb.send(command);

  return response.Items?.[0];
};