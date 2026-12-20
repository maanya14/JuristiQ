const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    console.log("Mongo URI:", process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected via Mongoose!");

    // Remove legacy indexes that made case_ref_no unique across the whole
    // collection. Reference numbers are unique only within an advocate/user.
    for (const collectionName of ["cases", "clients", "fees"]) {
      const collection = mongoose.connection.db.collection(collectionName);
      const indexes = await collection.indexes();
      for (const index of indexes) {
        if (
          index.unique &&
          index.key &&
          Object.keys(index.key).length === 1 &&
          index.key.case_ref_no === 1
        ) {
          await collection.dropIndex(index.name);
          console.log(`Dropped legacy index ${index.name} from ${collectionName}`);
        }
      }
    }
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
  }
};

module.exports = connectDB;


