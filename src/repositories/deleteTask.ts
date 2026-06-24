import { DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../utils/dynamodb";

const TABLE_NAME = "Tasks";

export const deleteTask = async (taskCode: string) => {
  const command = new DeleteCommand({
    TableName: TABLE_NAME,

    Key: {
      taskCode,
    },
  });

  await dynamoDb.send(command);
};