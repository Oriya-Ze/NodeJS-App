const { MongoClient } = require('mongodb');

async function countFruits(mongoUrl) {
  const uri = mongoUrl;
  const client = new MongoClient(uri);

  try {
    const database = client.db('octopus');
    const data = database.collection('data');
    const fruit = await data.aggregate([{ $group: { _id: null, total: { $sum: "$qty"} }}]).toArray();
    return fruit[0].total;
  } finally {
    await client.close();
  }
}

module.exports = countFruits;