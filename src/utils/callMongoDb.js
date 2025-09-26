// // mongodb.js

// Read .env file and set environment variables
require("dotenv").config();

// Use official mongodb driver to connect to the server
const { MongoClient, ObjectId } = require("mongodb");

// New instance of MongoClient with connection string for Cosmos DB
const url = process.env.COSMOS_CONNECTION_STRING;

const client = new MongoClient(url);

async function createMongoFeedback(feedback) {
  await client.connect();

  const db = client.db("db-genai-test-001");
  console.log(`Existing database:\t${db.databaseName}\n`);

  const collection = db.collection("policygpt-test-feedback");

  await collection.insertOne(feedback);

  const query = { name: feedback.name };
  const update = { $set: feedback };
  const options = { upsert: true, new: true };

  // Insert via upsert (create or replace) doc to collection directly
  const upsertResult1 = await collection.updateOne(query, update, options);
  console.log(`upsertResult1: ${JSON.stringify(upsertResult1)}\n`);
}

module.exports = { client, createMongoFeedback };
